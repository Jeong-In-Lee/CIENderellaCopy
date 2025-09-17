import React from 'react';

function CustomInput({
	id,
	type = 'text',
	size = 'sm',
	disabled = '',
	placeHolder = 0,
	value,
	setValue, // 부모가 관리하는 상태 업데이트 함수
	isValid, // 유효성 상태 (부모에서 관리)
	onValidate, // 유효성 검사 후 부모에게 전달하는 함수
	onBlur,
}) {
	const inputSizeClasses = {
		full: 'w-[494px] h-[84px]',
		mid: 'w-[150px] h-[32px]',
		sm: 'w-[104px] h-[32px]',
	};

	const handleChange = (e) => {
		setValue(e.target.value);
		onValidate(e.target.value, id);
	};

	const handleBlur = () => {
		onValidate(value, id);
		if (isValid) {
			onBlur();
		}
	};

	return (
		<div className="flex items-start relative">
			<input
				type={type}
				id={id}
				placeholder={placeHolder}
				value={value}
				onChange={handleChange}
				onBlur={handleBlur}
				className={`block ${
					inputSizeClasses[size]
				} px-3 text-gray-900 border border-gray-300 rounded-lg bg-cienWhite text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 ${disabled} ${
					isValid ? 'border-gray-300' : 'border-red-500'
				}`}
			/>
		</div>
	);
}

export default CustomInput;
