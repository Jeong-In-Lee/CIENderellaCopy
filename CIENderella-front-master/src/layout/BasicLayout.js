import React from 'react';
import colors from './color';
import ButtonComponent from '../components/ButtonComponent';
import { useLocation } from 'react-router-dom';

function BasicLayout({ navigate }) {
	const location = useLocation();

	//동적으로 버튼색과 글씨색 변경
	const getButtonColor = (path) => {
		var pathname = location.pathname;
		if (pathname === '/template') {
			pathname = '/cinderella';
		}
		return pathname === path ? colors.cienNeonBlue500 : colors.cienWhite;
	};
	const getButtonTextColor = (path) => {
		var pathname = location.pathname;
		if (pathname === '/template') {
			pathname = '/cinderella';
		}
		return pathname === path ? colors.cienWhite : colors.cienGray500;
	};

	return (
		<div>
			<aside className="h-full w-full bg-transparent pt-[152px] pl-[60px] pr-[32px] flex flex-col space-y-6 rounded-r-2xl transition-all duration-300">
				<ButtonComponent
					label="메인화면"
					onClicked={() => navigate('/main')}
					bgColor={getButtonColor('/main')}
					textColor={getButtonTextColor('/main')}
				/>
				<ButtonComponent
					label="야간 사용 신청"
					onClicked={() => navigate('/cinderella')}
					bgColor={getButtonColor('/cinderella')}
					textColor={getButtonTextColor('/cinderella')}
				/>
				<ButtonComponent
					label="키오스크"
					onClicked={() => navigate('/kiosk')}
					bgColor={getButtonColor('/kiosk')}
					textColor={getButtonTextColor('/kiosk')}
				/>
				<ButtonComponent
					label="권한 관리"
					onClicked={() => navigate('/auth')}
					bgColor={getButtonColor('/auth')}
					textColor={getButtonTextColor('/auth')}
				/>
			</aside>
		</div>
	);
}

export default BasicLayout;
