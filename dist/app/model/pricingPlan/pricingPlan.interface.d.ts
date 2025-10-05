export interface IPricingPlan {
    id: string;
    name: "Basic" | "Standard" | "Premium";
    price: number;
    features: string[];
    duration: string;
    status: "active" | "inactive";
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=pricingPlan.interface.d.ts.map