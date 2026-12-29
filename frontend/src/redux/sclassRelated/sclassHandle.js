import axios from 'axios';
import { apiErrorMessage, apiResponseErrorMessage } from '../../utils/apiError';
import {
    getRequest,
    getSuccess,
    getFailed,
    getError,
    getStudentsSuccess,
    detailsSuccess,
    getFailedTwo,
    getSubjectsSuccess,
    getSubDetailsSuccess,
    getSubDetailsRequest
} from './sclassSlice';

export const getAllSclasses = (id, address) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/${address}List/${id}`);
        if (Array.isArray(result.data)) {
            dispatch(getSuccess(result.data));
        } else dispatch(getFailedTwo(apiResponseErrorMessage(result.data, result.status, 'Classes could not be loaded.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Classes could not be loaded.')));
    }
}

export const getClassStudents = (id) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/Sclass/Students/${id}`);
        if (Array.isArray(result.data)) {
            dispatch(getStudentsSuccess(result.data));
        } else dispatch(getFailedTwo(apiResponseErrorMessage(result.data, result.status, 'Students in this class could not be loaded.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Students in this class could not be loaded.')));
    }
}

export const getClassDetails = (id, address) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/${address}/${id}`);
        if (result.data?._id) {
            dispatch(detailsSuccess(result.data));
        } else dispatch(getFailedTwo(apiResponseErrorMessage(result.data, result.status, 'Class details returned an unexpected API response.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Class details could not be loaded.')));
    }
}

export const getSubjectList = (id, address) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/${address}/${id}`);
        if (Array.isArray(result.data)) {
            dispatch(getSubjectsSuccess(result.data));
        } else dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'Subjects could not be loaded.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Subjects could not be loaded.')));
    }
}

export const getTeacherFreeClassSubjects = (id) => async (dispatch) => {
    dispatch(getRequest());

    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/FreeSubjectList/${id}`);
        if (Array.isArray(result.data)) {
            dispatch(getSubjectsSuccess(result.data));
        } else dispatch(getFailed(apiResponseErrorMessage(result.data, result.status, 'Available subjects could not be loaded.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Available subjects could not be loaded.')));
    }
}

export const getSubjectDetails = (id, address) => async (dispatch) => {
    dispatch(getSubDetailsRequest());

    try {
        const result = await axios.get(`${process.env.REACT_APP_BASE_URL}/${address}/${id}`);
        if (result.data?._id) {
            dispatch(getSubDetailsSuccess(result.data));
        } else dispatch(getError(apiResponseErrorMessage(result.data, result.status, 'Subject details returned an unexpected API response.')));
    } catch (error) {
        dispatch(getError(apiErrorMessage(error, 'Subject details could not be loaded.')));
    }
}
