export interface IUser {
    id: string;
    name: string;
    email: string;
    password: string;
    role: "admin" | "customer";
    status: "active" | "blocked" | "pending";
    profileImg?: string;
    isDeleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}
//# sourceMappingURL=user.interface.d.ts.map