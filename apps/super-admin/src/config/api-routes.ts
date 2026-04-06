import { REQ_TYPES } from "@core/ui";

export const API_ROUTES = {
    AUTH: {
        LOGIN: {
            method: REQ_TYPES.POST,
            url: () => "/api/auth/login",
            disableForceLogout: true,
        },
    },
    USER: {
        ME: {
            method: REQ_TYPES.GET,
            url: () => "/api/auth/me",
        },
    },
    ORGS: {
        GET_ORGS: {
            method: REQ_TYPES.GET,
            url: () => "/api/organizations",
        },
        CREATE_ORG: {
            method: REQ_TYPES.POST,
            url: () => "/api/organizations",
        },

    },
    ADMINS: {
        CREATE_ADMIN: {
            method: REQ_TYPES.POST,
            url: () => "/api/users/admins",
        },
    },
}