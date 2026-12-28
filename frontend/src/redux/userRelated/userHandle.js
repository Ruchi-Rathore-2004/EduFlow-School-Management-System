import axios from 'axios';
import { clearCsrfToken } from '../../api';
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
            dispatch(authFailed(result.data?.message || 'Sign-in returned an unexpected response.'));
        }
    } catch (error) {
        const serverMessage = error.response?.data?.message;
        if (serverMessage) dispatch(authFailed(serverMessage));
        else if (error.response) dispatch(authFailed(`Sign-in request failed (HTTP ${error.response.status}).`));
        else dispatch(authFailed('Could not initialize secure sign-in. Check the API proxy and backend availability.'));
    }
};

export const loginDemo = (role) => async (dispatch) => {
    dispatch(authRequest());
    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/DemoLogin`, { role }, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data?.role === role) dispatch(authSuccess(result.data));
        else dispatch(authFailed(result.data?.message || 'Demo login returned an unexpected response.'));
    } catch (error) {
        const serverMessage = error.response?.data?.message;
        if (serverMessage) dispatch(authFailed(serverMessage));
        else if (error.response) dispatch(authFailed(`Demo login request failed (HTTP ${error.response.status}).`));
        else dispatch(authFailed('Could not initialize secure demo login. Check the API proxy and backend availability.'));
    }
};

export const registerStudentAccount = (fields) => async (dispatch) => {
    dispatch(authRequest());
    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/StudentSignUp`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data?.role === 'Student') dispatch(authSuccess(result.data));
        else dispatch(authFailed(result.data?.message || 'Student registration returned an unexpected response.'));
    } catch (error) {
        const serverMessage = error.response?.data?.message;
        if (serverMessage) dispatch(authFailed(serverMessage));
        else if (error.response) dispatch(authFailed(`Registration request failed (HTTP ${error.response.status}).`));
        else dispatch(authFailed('Could not initialize secure registration. Check the API proxy and backend availability.'));
    }
};

export const registerTeacherAccount = (fields) => async (dispatch) => {
    dispatch(authRequest());
    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/TeacherSignUp`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data?.role === 'Teacher') dispatch(authSuccess(result.data));
        else dispatch(authFailed(result.data?.message || 'Teacher registration returned an unexpected response.'));
    } catch (error) {
        const serverMessage = error.response?.data?.message;
        if (serverMessage) dispatch(authFailed(serverMessage));
        else if (error.response) dispatch(authFailed(`Registration request failed (HTTP ${error.response.status}).`));
        else dispatch(authFailed('Could not initialize secure registration. Check the API proxy and backend availability.'));
    }
};

export const registerAdminBootstrap = (fields, bootstrapKey) => async (dispatch) => {
    dispatch(authRequest());
    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/AdminBootstrap`, fields, {
            headers: { 'Content-Type': 'application/json', 'x-admin-bootstrap-key': bootstrapKey },
        });
        if (result.data?.role === 'Admin') dispatch(authSuccess(result.data));
        else dispatch(authFailed(result.data?.message || 'Admin registration returned an unexpected response.'));
    } catch (error) {
        const serverMessage = error.response?.data?.message;
        if (serverMessage) dispatch(authFailed(serverMessage));
        else if (error.response) dispatch(authFailed(`Registration request failed (HTTP ${error.response.status}).`));
        else dispatch(authFailed('Could not initialize secure registration. Check the API proxy and backend availability.'));
    }
};

export const registerUser = (fields, role) => async (dispatch) => {
    dispatch(authRequest());

    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/${role}Reg`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data.schoolName) {
            dispatch(authSuccess(result.data));
        }
        else if (result.data.school) {
            dispatch(stuffAdded());
        }
        else {
            dispatch(authFailed(result.data.message));
        }
    } catch (error) {
        dispatch(authError(error));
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
        if (result.data) {
            dispatch(doneSuccess(result.data));
        }
    } catch (error) {
        dispatch(getError(error));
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
            dispatch(getFailed(result.data.message));
            return false;
        } else {
            dispatch(getDeleteSuccess());
            return true;
        }
    } catch (error) {
        dispatch(getError(error));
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
        dispatch(getError(error));
    }
}

export const addStuff = (fields, address) => async (dispatch) => {
    dispatch(authRequest());

    try {
        const result = await axios.post(`${process.env.REACT_APP_BASE_URL}/${address}Create`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });

        if (result.data.message) {
            dispatch(authFailed(result.data.message));
        } else {
            dispatch(stuffAdded(result.data));
        }
    } catch (error) {
        dispatch(authError(error));
    }
};
