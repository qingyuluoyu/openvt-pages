import type { DemoRow } from "./fixtures";
import { demoAccount } from "./mode";
import { DemoError, insertRow, listRows, makeRow, readRow, rows, writeCollections, writeRows } from "./repository";

export const plans = "/vortflow/test-plans";
const cases = "/vortflow/test-cases";
const planCases = "/demo/plan-cases";
const executions = "/demo/plan-executions";
const results = ["passed", "failed", "blocked", "skipped"];

function caseRows(planId: string) {
    const tests = new Map(rows(cases).map(row => [row.id, row]));
    const members = new Map(rows("/admin/members").map(row => [row.id, row.name]));
    const history = rows(executions);
    return rows(planCases).filter(row => row.plan_id === planId).flatMap(row => {
        const test = tests.get(row.test_case_id);
        if (!test) return [];
        const attempts = history.filter(entry => entry.plan_case_id === row.id);
        const latest = attempts[0];
        return [{ ...test, id: row.id, plan_case_id: row.id, test_case_id: test.id, sort_order: row.sort_order,
            maintainer_name: members.get(test.maintainer_id) || "", latest_result: latest?.result || "", latest_notes: latest?.notes || "",
            latest_executed_at: latest?.created_at || null, execution_count: attempts.length,
            execution_distribution: Object.fromEntries(results.map(result => [result, attempts.filter(entry => entry.result === result).length])) }];
    }).sort((a, b) => a.sort_order - b.sort_order);
}

export function testPlanSummary(plan: DemoRow) {
    const records = caseRows(plan.id);
    return { ...plan, total_cases: records.length, executed_cases: records.filter(row => row.latest_result).length,
        ...Object.fromEntries(results.map(result => [result, records.filter(row => row.latest_result === result).length])) };
}

export function removePlanCases(changes: Record<string, DemoRow[]>) {
    const planIds = new Set((changes[plans] ?? rows(plans)).map(row => row.id));
    const caseIds = new Set((changes[cases] ?? rows(cases)).map(row => row.id));
    const remaining = rows(planCases).filter(row => planIds.has(row.plan_id) && caseIds.has(row.test_case_id));
    const remainingIds = new Set(remaining.map(row => row.id));
    changes[planCases] = remaining;
    changes[executions] = rows(executions).filter(row => remainingIds.has(row.plan_case_id));
}

export function testPlanResponse(method: string, path: string, query: URLSearchParams, data: DemoRow) {
    const match = /^\/vortflow\/test-plans\/([^/]+)\/cases(?:\/([^/]+)(?:\/(executions))?)?$/.exec(path);
    if (!match) return undefined;
    const [, planId, planCaseId, action] = match;
    const plan = readRow(plans, planId!);
    if (!planCaseId && method === "GET") {
        const { entries, total } = listRows(caseRows(plan.id), query);
        return { items: entries, total };
    }
    if (!planCaseId && method === "POST") {
        const records = rows(planCases);
        const related = records.filter(row => row.plan_id === plan.id);
        const existing = new Set(related.map(row => row.test_case_id));
        const ids = new Set<string>(Array.isArray(data.test_case_ids) ? data.test_case_ids : []);
        let order = Math.max(0, ...related.map(row => row.sort_order));
        const added = [...ids].filter(id => !existing.has(id)).map(id => {
            const testCase = readRow(cases, id);
            return makeRow(planCases, { plan_id: plan.id, test_case_id: testCase.id, sort_order: ++order });
        });
        writeRows(planCases, [...records, ...added]);
        return { ok: true, added: added.length };
    }
    if (!planCaseId) return undefined;
    const link = readRow(planCases, planCaseId);
    if (link.plan_id !== plan.id) throw new DemoError(404, "该用例不在此计划中。");
    if (!action && method === "DELETE") {
        writeCollections({ [planCases]: rows(planCases).filter(row => row.id !== link.id),
            [executions]: rows(executions).filter(row => row.plan_case_id !== link.id) });
        return { ok: true };
    }
    if (action && method === "GET") {
        const members = new Map(rows("/admin/members").map(row => [row.id, row.name]));
        return { items: rows(executions).filter(row => row.plan_case_id === link.id)
            .map(row => ({ ...row, executor_name: members.get(row.executor_id) || "" })) };
    }
    if (action && method === "POST") {
        if (!results.includes(data.result)) throw new DemoError(400, "请选择测试执行结果。");
        if (data.bug_id) readRow("/vortflow/bugs", data.bug_id);
        return insertRow(executions, { plan_case_id: link.id, result: data.result, notes: data.notes || "",
            executor_id: readRow("/admin/members", data.executor_id || demoAccount.member_id).id, bug_id: data.bug_id || null });
    }
    return undefined;
}
