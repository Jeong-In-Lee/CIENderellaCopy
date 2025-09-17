import { useState } from 'react';

function SmallModal({ buttonClicked, label, title, body }) {
	return (
		<div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center w-full h-screen bg-black bg-opacity-50">
			<div className="relative  min-w-[562px] min-h-[226px] bg-white dark:bg-gray-700">
				{/* 모달 헤더 */}
				<div className="px-[23px]">
					<div className="flex items-center justify-between rounded-t pt-[29px]">
						<h2 className="text-title-medium font-title-medium font-bold text-cienGray-100">
							{label}
						</h2>
					</div>
					{/* 모달 본문 */}
					<div className="flex flex-col">
						<h2 className="pt-[20px] text-title-small font-title-small font-bold  text-cienGray-100">
							{title}
						</h2>
						<p className="pt-[12px] pb-[20px] text-body-medium font-body-medium font-medium text-cienGray-300 whitespace-pre-line">
							{body}
						</p>
					</div>
				</div>
				{/* 모달 푸터 */}
				<div className="flex justify-end pb-[7px] pr-[13px]">
					<button
						onClick={buttonClicked}
						className="min-w-[130px] min-h-[42px] text-white bg-cienNeonBlue-700 hover:bg-cienNeonBlue-500 text-action-small font-action-small font-Medium focus:ring-4 focus:outline-none focus:ring-blue-300 px-[57px] py-[13px] text-center"
					>
						확인
					</button>
				</div>
			</div>
		</div>
	);
}

export default SmallModal;
