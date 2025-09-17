import PropTypes from 'prop-types';
import React from 'react';
import colors from '../layout/color';

function ButtonComponent({
	label,
	onClicked,
	bgColor,
	textColor,
	width,
	height,
	design = '',
	disabled = false,
}) {
	return (
		<button
			onClick={onClicked}
			className={`rounded-[27px] flex justify-center items-center font-action-medium text-center ${design}`}
			style={{
				backgroundColor: bgColor,
				color: textColor,
				width: width || '228px',
				height: height || '54px',
				disabled: disabled,
			}}
			disabled={disabled}
		>
			{label}
		</button>
	);
}

ButtonComponent.propTypes = {
	label: PropTypes.string,
	onClicked: PropTypes.func,
	bgColor: PropTypes.string, // 배경색
	textColor: PropTypes.string, // 글자색
	width: PropTypes.string, // 버튼 너비
	height: PropTypes.string, // 버튼 높이
	design: PropTypes.string,
	disabled: PropTypes.bool,
};

ButtonComponent.defaultProps = {
	bgColor: colors.cienWhite,
	textColor: colors.grayText,
	width: '228px',
	height: '54px',
	design: '',
};

export default ButtonComponent;
