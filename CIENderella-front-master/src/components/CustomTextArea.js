import React from 'react';

function CustomTextArea({
	id,
	size = 'full',
	placeHolder = '',
	value,
	setValue, // 부모가 관리하는 상태 업데이트 함수
	onBlur = () => {},
}) {
	const inputSizeClasses = {
		full: 'w-[494px] h-[84px]',
		sm: 'w-[104px] h-[32px]',
		mid: 'w-[150px] h-[32px]',
	};

	const handleChange = (e) => {
		setValue(e.target.value);
	};

	const handleBlur = () => {
		onBlur();
	};

	return (
		<div className="flex items-start relative">
			<textarea
				id={id}
				placeholder={placeHolder}
				value={value}
				onChange={handleChange}
				onBlur={handleBlur}
				className={`overflow-auto resize-none break-words block ${inputSizeClasses[size]} p-2 text-gray-900 border border-gray-300 rounded-lg bg-cienWhite text-xs focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500 
				}`}
			/>
		</div>
	);
}

export default CustomTextArea;
