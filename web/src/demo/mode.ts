export const isPagesDemo = import.meta.env.VITE_OPENVT_PAGES === "1";
export const logoUrl = `${import.meta.env.BASE_URL}logo.png`;
export const noticeUrl = `${import.meta.env.BASE_URL}open-source.html`;
export const demoToken = "openvt-pages-local";
export const demoAccount = {
    member_id: "member-demo",
    name: "演示管理员",
    email: "",
    avatar_url: "",
    position: "项目负责人",
    department: "演示研发组",
    roles: ["admin"],
    platform_accounts: {},
};
