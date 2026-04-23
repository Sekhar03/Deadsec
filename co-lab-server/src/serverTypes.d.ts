import express from "express";

interface LoginRequest extends express.Request {
	body: {
		email: string;
		password: string;
	};
}
interface RegisterRequest extends express.Request {
	body: {
		name: string;
		email: string;
		password: string;
		loginDirectly: boolean;
	};
}
interface CreateTeamRequest extends express.Request {
	body: {
		name: string;
		description?: string;
	};
}
interface AddMemberRequest extends express.Request {
	body: {
		teamId: string;
		userId: string;
	};
}
interface SendMessageRequest extends express.Request {
	body: {
		teamId: string;
		content: string;
	};
}
interface UpdateProfileRequest extends express.Request {
	body: {
		name?: string;
		bio?: string;
	};
}

// setting session types
declare module "express-session" {
	export interface SessionData {
		userId: string;
	}
}
