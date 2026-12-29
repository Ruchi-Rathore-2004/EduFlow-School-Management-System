import axios from 'axios';
import { clearCsrfToken } from '../../api';
import { apiErrorMessage, apiResponseErrorMessage } from '../../utils/apiError';
import {
    authRequest,
    stuffAdded,
    authSuccess,
    authFailed,
    authError,
    authLogout,
    doneSuccess,
    getDeleteSuccess,
    getRequest,
    getFailed,
    getError,
} from './userSlice';

export const loginUser = (fields, role) => async (dispatch) => {
    dispatch(authRequest());

    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/${role}Login`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data?.role) {
            dispatch(authSuccess(result.data));
        } else {
            dispatch(authFailed(apiResponseErrorMessage(result.data, result.status, 'Sign-in returned an unexpected API response.')));
        }
    } catch (error) {
        dispatch(authFailed(apiErrorMessage(error, 'Sign-in failed.')));
    }
};

export const loginDemo = (role) => async (dispatch) => {
    dispatch(authRequest());
    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/DemoLogin`, { role }, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data?.role === role) dispatch(authSuccess(result.data));
        else dispatch(authFailed(apiResponseErrorMessage(result.data, result.status, 'Demo login returned an unexpected API response.')));
    } catch (error) {
        dispatch(authFailed(apiErrorMessage(error, 'Demo login failed.')));
    }
};

export const registerStudentAccount = (fields) => async (dispatch) => {
    dispatch(authRequest());
    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/StudentSignUp`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data?.role === 'Student') dispatch(authSuccess(result.data));
        else dispatch(authFailed(apiResponseErrorMessage(result.data, result.status, 'Student registration returned an unexpected API response.')));
    } catch (error) {
        dispatch(authFailed(apiErrorMessage(error, 'Student registration failed.')));
    }
};

export const registerTeacherAccount = (fields) => async (dispatch) => {
    dispatch(authRequest());
    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/TeacherSignUp`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data?.role === 'Teacher') dispatch(authSuccess(result.data));
        else dispatch(authFailed(apiResponseErrorMessage(result.data, result.status, 'Teacher registration returned an unexpected API response.')));
    } catch (error) {
        dispatch(authFailed(apiErrorMessage(error, 'Teacher registration failed.')));
    }
};

export const registerAdminBootstrap = (fields, bootstrapKey) => async (dispatch) => {
    dispatch(authRequest());
    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/AdminBootstrap`, fields, {
            headers: { 'Content-Type': 'application/json', 'x-admin-bootstrap-key': bootstrapKey },
        });
        if (result.data?.role === 'Admin') dispatch(authSuccess(result.data));
        else dispatch(authFailed(apiResponseErrorMessage(result.data, result.status, 'Admin registration returned an unexpected API response.')));
    } catch (error) {
        dispatch(authFailed(apiErrorMessage(error, 'Admin registration failed.')));
    }
};

export const registerUser = (fields, role) => async (dispatch) => {
    dispatch(authRequest());

    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/${role}Reg`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data?.schoolName) {
            dispatch(authSuccess(result.data));
        }
        else if (result.data?.school) {
            dispatch(stuffAdded());
        }
        else {
            dispatch(authFailed(apiResponseErrorMessage(result.data, result.status, `${role} registration returned an unexpected API response.`)));
        }
    } catch (error) {
        dispatch(authError(apiErrorMessage(error, `${role} registration failed.`)));
    }
};

export const logoutUser = () => async (dispatch) => {
    try {
        await axios.post(`${process.env.REACT_APP_BASE_URL}/Logout`);
    } catch (_error) {
        // Always clear the local session if the server cannot be reached.
    }
    clearCsrfToken();
    dispatch(authLogout());
};

export const getUserDetails = (id, address) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/${address}/${id}`);
        if (result.data?._id) {
            dispatch(doneSuccess(result.data));
        } else {
            dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'The student details response was incomplete.')));
        }
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Student details could not be loaded.')));
    }
}

// export const deleteUser = (id, address) => async (dispatch) => {
//     dispatch(getRequest());

//     try {
//         const result = await axios.delete(`${process.env.REACT_APP_BASE_URL}/${address}/${id}`);
//         if (result.data.message) {
//             dispatch(getFailed(result.data.message));
//         } else {
//             dispatch(getDeleteSuccess());
//         }
//     } catch (error) {
//         dispatch(getError(error));
//     }
// }


export const deleteUser = (id, address) => async (dispatch) => {
    dispatch(getRequest());
    try {
        const result = await axios.delete(`${process.env.REACT_APP_BASE_URL}/${address}/${id}`);
        if (result.data?.message) {
            dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'The record could not be deleted.')));
            return false;
        } else if (!result.data || typeof result.data !== 'object') {
            dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'The delete response was unexpected.')));
            return false;
        } else {
            dispatch(getDeleteSuccess());
            return true;
        }
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'The record could not be deleted.')));
        return false;
    }
}

export const updateUser = (fields, id, address) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.put(`${process.env.REACT_APP_BASE_URL}/${address}/${id}`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data.schoolName) {
            dispatch(authSuccess(result.data));
        }
        else {
            dispatch(doneSuccess(result.data));
        }
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'The record could not be updated.')));
    }
}

export const addStuff = (fields, address) => async (dispatch) => {
    dispatch(authRequest());

    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/${address}Create`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });

        if (result.data?.message) {
            dispatch(authFailed(apiResponseErrorMessage(result.data, result.status, 'The record could not be saved.')));
        } else if (result.data && typeof result.data === 'object') {
            dispatch(stuffAdded(result.data));
        } else {
            dispatch(authFailed(apiResponseErrorMessage(result.data, result.status, 'The save response was unexpected.')));
        }
    } catch (error) {
        dispatch(authError(apiErrorMessage(error, 'The record could not be saved.')));
    }
};
