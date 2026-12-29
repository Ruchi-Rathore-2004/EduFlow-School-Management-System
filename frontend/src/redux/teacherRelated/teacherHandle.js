import axios from 'axios';
import { apiErrorMessage, apiResponseErrorMessage } from '../../utils/apiError';
import {
    getRequest,
    getSuccess,
    getFailed,
    getError,
    postDone,
    doneSuccess
} from './teacherSlice';

export const getAllTeachers = (id) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/Teachers/${id}`);
        if (Array.isArray(result.data)) {
            dispatch(getSuccess(result.data));
        } else dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'Teacher records could not be loaded.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Teacher records could not be loaded.')));
    }
}

export const getTeacherDetails = (id) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/Teacher/${id}`);
        if (result.data?._id) {
            dispatch(doneSuccess(result.data));
        } else dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'Teacher details returned an unexpected API response.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Teacher details could not be loaded.')));
    }
}

export const updateTeachSubject = (teacherId, teachSubject) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.put(`${process.env.REACT_APP_BASE_URL}/TeacherSubject`, { teacherId, teachSubject }, {
            headers: { 'Content-Type': 'application/json' },
        });
        if (!result.data?._id) {
            dispatch(getError(apiResponseErrorMessage(result.data, result.status, 'Teacher assignment returned an unexpected API response.')));
            return false;
        }
        dispatch(postDone());
        return true;
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Teacher assignment could not be saved.')));
        return false;
    }
}
