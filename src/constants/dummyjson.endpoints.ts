export const DummyJsonEndpoints = {
	PRODUCTS: '/products',
	PRODUCT_BY_ID: (id: number) => `/products/${id}`,
	PRODUCT_SEARCH: '/products/search',
	USERS: '/users',
	USER_BY_ID: (id: number) => `/users/${id}`,
	AUTH_LOGIN: '/auth/login',
	AUTH_REFRESH: '/auth/refresh',
    ADD_USER: '/users/add',
	POSTS: '/posts'
};
