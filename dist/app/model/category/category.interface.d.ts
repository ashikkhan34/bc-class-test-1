export interface ICategory {
    id: string;
    name: string;
    description?: string;
    slug: string;
    status: "active" | "inactive";
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=category.interface.d.ts.map