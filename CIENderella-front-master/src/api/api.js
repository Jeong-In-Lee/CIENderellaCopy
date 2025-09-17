import axios from 'axios';

const SERVER = process.env.REACT_APP_API_SERVER_HOST;
const API_KEY = process.env.REACT_APP_API_SERVER_API_KEY;

const headers = {
	Authorization: `ApiKey ${API_KEY}`,
};

// ---------------writer 관련 api--------------------
export const getWriterList = async () => {
	const res = await axios.get(`${SERVER}writers`, { headers });
	return res.data;
};

export const postWriter = async (writer) => {
	const res = await axios.post(`${SERVER}writers`, writer, { headers });
	return res;
};

export const patchWriter = async (writer) => {
	const res = await axios.patch(`${SERVER}writers/${writer.id}`, writer, {
		headers,
	});
	return res;
};

export const deleteWriter = async (id) => {
	const res = await axios.delete(`${SERVER}writers/${id}`, { headers });
	return res;
};

//-------------reason 관련 api-------------------
export const getReasonList = async () => {
	const res = await axios.get(`${SERVER}reasons`, { headers });
	return res.data;
};

export const postReason = async (reason) => {
	const res = await axios.post(`${SERVER}reasons`, reason, { headers });
	return res;
};

export const patchReason = async (reason) => {
	const res = await axios.patch(`${SERVER}reasons/${reason.id}`, reason, {
		headers,
	});
	return res;
};

export const deleteReason = async (id) => {
	const res = await axios.delete(`${SERVER}reasons/${id}`, { headers });
	return res;
};

//--------------template page content api -----------
export const getContent = async () => {
	const res = await axios.get(`${SERVER}content`, { headers });
	return res;
};

export const patchContent = async (content) => {
	const res = await axios.patch(`${SERVER}content`, content, { headers });
	return res;
};

//------------------kiosk page api--------------------
export const getVideoConfig = async () => {
	const res = await axios.get(`${SERVER}gallery/config`, { headers });
	return res;
};

export const patchVideoConfig = async (videoConfig) => {
	const res = await axios.patch(`${SERVER}gallery/config`, videoConfig, {
		headers,
	});
	return res;
};

export const getMediaList = async () => {
	const res = await axios.get(`${SERVER}medias`, { headers });
	console.log(res.data);
	return res.data;
};

export const postExpand = async (id) => {
	const res = await axios.post(
		`${SERVER}medias/${id}/prolong-due-date`,
		{},
		{
			headers,
		},
	);
	return res.data;
};

export const deleteMedia = async (id) => {
	const res = await axios.delete(`${SERVER}medias/${id}`, { headers });
	return res;
};

export const postOrderMoveUp = async (id) => {
	const res = await axios.post(
		`${SERVER}medias/${id}/order/up`,
		{},
		{ headers },
	);
	return res.data;
};

export const postOrderMoveDown = async (id) => {
	const res = await axios.post(
		`${SERVER}medias/${id}/order/down`,
		{},
		{
			headers,
		},
	);
	return res.data;
};

export const postMedia = async (file, uploader) => {
	const formData = new FormData();
	formData.append('file', file);
	try {
		const response = await axios.post(`${SERVER}medias/upload`, formData, {
			headers: {
				'Content-Type': 'multipart/form-data',
				Authorization: `ApiKey ${API_KEY}`,
			},
			params: {
				uploader: uploader,
			},
		});
	} catch (error) {
		console.error('업로드 실패:', error);
	}
};

export const getMedia = async (media) => {
	const url =
		media.mediaType.split('/')[0] === 'image'
			? `${SERVER}medias/${media.id}`
			: `${SERVER}medias/${media.id}/thumbnail`;

	const res = await axios.get(url, { headers, responseType: 'blob' });

	if (media.mediaType.split('/')[0] === 'image') {
		return URL.createObjectURL(res.data);
	} else {
		return URL.createObjectURL(res.data);
	}
};
