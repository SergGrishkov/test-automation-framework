import Joi from 'joi';

export const Schema = {
	UserDummy: Joi.object({
		users: Joi.array()
			.items(
				Joi.object({
					id: Joi.number().required(),
					firstName: Joi.string().required(),
					lastName: Joi.string().required(),
					maidenName: Joi.string().allow('').required(),
					age: Joi.number().required(),
					gender: Joi.string().required(),
					email: Joi.string().required(),
					phone: Joi.string().required(),
					username: Joi.string().required(),
					password: Joi.string().required(),
					birthDate: Joi.string().required(),
					image: Joi.string(),
					bloodGroup: Joi.string(),
					height: Joi.number(),
					weight: Joi.number(),
					eyeColor: Joi.string(),
					hair: Joi.object({
						color: Joi.string().required(),
						type: Joi.string().required(),
					}),
					ip: Joi.string(),
					address: Joi.object({
						address: Joi.string().required(),
						city: Joi.string().required(),
						state: Joi.string().required(),
						stateCode: Joi.string().required(),
						postalCode: Joi.string().required(),
						coordinates: Joi.object({
							lat: Joi.number().required(),
							lng: Joi.number().required(),
						}).required(),
						country: Joi.string().required(),
					}),
					macAddress: Joi.string(),
					university: Joi.string(),
					bank: Joi.object({
						cardExpire: Joi.string().required(),
						cardNumber: Joi.string().required(),
						cardType: Joi.string().required(),
						currency: Joi.string().required(),
						iban: Joi.string().required(),
					}),
					company: Joi.object({
						department: Joi.string().required(),
						name: Joi.string().required(),
						title: Joi.string().required(),
						address: Joi.object({
							address: Joi.string().required(),
							city: Joi.string().required(),
							state: Joi.string().required(),
							stateCode: Joi.string().required(),
							postalCode: Joi.string().required(),
							coordinates: Joi.object({
								lat: Joi.number().required(),
								lng: Joi.number().required(),
							}).required(),
							country: Joi.string().required(),
						}).required(),
					}),
					ein: Joi.string(),
					ssn: Joi.string(),
					userAgent: Joi.string(),
					crypto: Joi.object({
						coin: Joi.string().required(),
						wallet: Joi.string().required(),
						network: Joi.string().required(),
					}),
					role: Joi.string(),
				}),
			)
			.required(),
		total: Joi.number().required(),
		skip: Joi.number().required(),
		limit: Joi.number().required(),
	}),
	UserJph: Joi.object({
		id: Joi.number().required(),
		name: Joi.string().required(),
		username: Joi.string().required(),
		email: Joi.string().required(),
		address: Joi.object({
			street: Joi.string().required(),
			suite: Joi.string().required(),
			city: Joi.string().required(),
			zipcode: Joi.string().required(),
			geo: Joi.object({
				lat: Joi.string().required(),
				lng: Joi.string().required(),
			}).required(),
		}).required(),
		phone: Joi.string().required(),
		website: Joi.string().required(),
		company: Joi.object({
			name: Joi.string().required(),
			catchPhrase: Joi.string().required(),
			bs: Joi.string().required(),
		}).required(),
	}),
	ApiError: Joi.object({
		message: Joi.string(),
		code: Joi.string(),
		status: Joi.number(),
		statusText: Joi.string(),
	}),
};
