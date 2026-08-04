import { z } from 'zod';
export declare const createCampaignSchema: z.ZodObject<{
    name: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodEnum<["DRAFT", "ACTIVE", "PAUSED", "COMPLETED", "CANCELLED"]>>;
    budget: z.ZodNumber;
    startDate: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodOptional<z.ZodDate>]>;
    endDate: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodOptional<z.ZodDate>]>;
}, "strip", z.ZodTypeAny, {
    name: string;
    budget: number;
    description?: string | undefined;
    status?: "DRAFT" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CANCELLED" | undefined;
    startDate?: string | Date | undefined;
    endDate?: string | Date | undefined;
}, {
    name: string;
    budget: number;
    description?: string | undefined;
    status?: "DRAFT" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CANCELLED" | undefined;
    startDate?: string | Date | undefined;
    endDate?: string | Date | undefined;
}>;
export declare const updateCampaignSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    status: z.ZodOptional<z.ZodOptional<z.ZodEnum<["DRAFT", "ACTIVE", "PAUSED", "COMPLETED", "CANCELLED"]>>>;
    budget: z.ZodOptional<z.ZodNumber>;
    startDate: z.ZodOptional<z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodOptional<z.ZodDate>]>>;
    endDate: z.ZodOptional<z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodOptional<z.ZodDate>]>>;
}, "strip", z.ZodTypeAny, {
    name?: string | undefined;
    description?: string | undefined;
    status?: "DRAFT" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CANCELLED" | undefined;
    budget?: number | undefined;
    startDate?: string | Date | undefined;
    endDate?: string | Date | undefined;
}, {
    name?: string | undefined;
    description?: string | undefined;
    status?: "DRAFT" | "ACTIVE" | "PAUSED" | "COMPLETED" | "CANCELLED" | undefined;
    budget?: number | undefined;
    startDate?: string | Date | undefined;
    endDate?: string | Date | undefined;
}>;
//# sourceMappingURL=campaign.validator.d.ts.map