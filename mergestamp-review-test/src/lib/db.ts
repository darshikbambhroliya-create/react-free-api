export const db = {
  user: {
    async findUnique({ where }: { where: { id: string } }) {
      if (where.id === "1") {
        return {
          id: "1",
          name: "John",
          email: "john@example.com",
        };
      }

      return null;
    },
  },
};
