export const JsonPlaceholderEndpoints = {
	POSTS: '/posts',
	POST_BY_ID: (id: number) => `/posts/${id}`,
	COMMENTS: '/comments',
	COMMENT_BY_ID: (id: number) => `/comments/${id}`,
	ALBUMS: '/albums',
	ALBUM_BY_ID: (id: number) => `/albums/${id}`,
	PHOTOS: '/photos',
	PHOTOS_BY_ID: (id: number) => `/photos/${id}`,
	TODOS: '/todos',
	TODO_BY_ID: (id: number) => `/todos/${id}`,
	USERS: '/users',
	USER_BY_ID: (id: number) => `/users/${id}`,
};
