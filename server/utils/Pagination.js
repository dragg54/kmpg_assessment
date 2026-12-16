export const getPagination = (query = {}) => {
    const page = Number(query.page ?? 1);
    const limit = Number(query.limit ?? 10);

    if (!Number.isInteger(page) || page < 1) {
        throw new Error('Page must be a positive integer');
    }

    if (!Number.isInteger(limit) || limit < 1) {
        throw new Error('Limit must be a positive integer');
    }

    const validatedLimit = Math.min(limit, 100);

    return {
        page,
        limit: validatedLimit,
        offset: (page - 1) * validatedLimit
    };
};

export const getPaginationMeta = (total, page, limit) => {
    const totalPages = Math.ceil(total / limit);

    return {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1
    };
};
