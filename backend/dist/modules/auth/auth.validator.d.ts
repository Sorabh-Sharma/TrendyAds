import { z } from 'zod';
export declare const registerSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    role: z.ZodDefault<z.ZodEnum<["USER", "ADMIN", "ADVERTISER", "PUBLISHER"]>>;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    role: "USER" | "ADMIN" | "ADVERTISER" | "PUBLISHER";
    name?: string | undefined;
}, {
    email: string;
    password: string;
    name?: string | undefined;
    role?: "USER" | "ADMIN" | "ADVERTISER" | "PUBLISHER" | undefined;
}>;
export declare const loginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const tokenRefreshSchema: z.ZodObject<{
    refreshToken: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    refreshToken?: string | undefined;
}, {
    refreshToken?: string | undefined;
}>;
//# sourceMappingURL=auth.validator.d.ts.map