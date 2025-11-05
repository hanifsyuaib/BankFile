import axios from 'axios'
import tokenManager from '@/commons/utils/token'
import environment from '@/commons/utils/environment'


const saveAccount = (data = {}) => {
	let body = data;
	const formData = new FormData();
	/*Object.entries(data).forEach(([key, value ]) => {
		formData.append(key, value);
	});*/

	Object.entries(data).forEach(([key, value]) => {
		if (Array.isArray(value) && value.every(item => item instanceof File)) {
			value.forEach(file => formData.append(key, file));
		} else {
			formData.append(key, value);
		}
	});

	body = formData;

	const { getToken } = tokenManager();
	const token = getToken();
	
	return axios.post(`${environment.rootApi}/call/account/save`, body,
	{
		params: { token },
		
		headers: {
			'Authorization': token,
			
		}
	})} 

export default saveAccount
