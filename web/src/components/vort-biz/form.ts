import { Form } from "@openvort/vort-ui";
import type { ZodType } from "zod";

type FormInstance = InstanceType<typeof Form>;
type FormProps = FormInstance["$props"];
type LegacyFormProps = Omit<FormProps, "rules"> & { rules?: FormProps["rules"] | ZodType };

// VortForm passes raw schemas to vee-validate's Zod 3 adapter at runtime.
export const VortForm = Form as unknown as new () => Omit<FormInstance, "$props"> & { $props: LegacyFormProps };
