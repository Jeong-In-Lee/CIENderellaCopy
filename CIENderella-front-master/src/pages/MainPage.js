import React from 'react';
import { useNavigate } from 'react-router-dom';
import BasicLayout from '../layout/BasicLayout';

function MainPage(props) {
	const navigate = useNavigate();
	return (
		<div>
			<BasicLayout navigate={navigate}></BasicLayout>
		</div>
	);
}

export default MainPage;
