import axios from 'axios';
import { apiErrorMessage, apiResponseErrorMessage } from '../../utils/apiError';
import {
    getRequest,
    getSuccess,
    getFailed,
    getError,
    stuffDone
} from './studentSlice';

export const getAllStudents = (id) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/Students/${id}`);
        if (Array.isArray(result.data)) {
            dispatch(getSuccess(result.data));
        } else dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'Student records could not be loaded.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Student records could not be loaded.')));
    }
}

export const updateStudentFields = (id, fields, address) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.put(`${process.env.REACT_APP_BASE_URL}/${address}/${id}`, fields, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (result.data?.message) {
            dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'The student update failed.')));
        } else if (result.data && typeof result.data === 'object') {
            dispatch(stuffDone());
        } else dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'The student update returned an unexpected API response.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'The student update failed.')));
    }
}

export const removeStuff = (id, address) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.put(`${process.env.REACT_APP_BASE_URL}/${address}/${id}`);
        if (result.data?.message) {
            dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'The student record update failed.')));
        } else if (result.data && typeof result.data === 'object') {
            dispatch(stuffDone());
        } else dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'The student record update returned an unexpected API response.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'The student record update failed.')));
    }
}
