import { useState } from 'react';

function AccountDeleteModal({
	deleteButtonClicked,
	cancelButtonClicked,
	name,
	email,
	option,
}) {
	return (
		<div className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center w-full h-screen bg-black bg-opacity-50">
			<div className="relative  min-w-[562px] min-h-[226px] bg-white dark:bg-gray-700">
				{/* 모달 헤더 */}
				<div className="px-[23px] min-w-[516px] min-h-[148px] pb-[79px]">
					<div className="flex items-center justify-between rounded-t pt-[29px]">
						<h2 className="text-title-medium font-title-medium font-bold text-cienGray-100">
							선택한 회원을 삭제할까요?
						</h2>
					</div>
					{/* 모달 본문 */}
					<div className="flex flex-col">
						<p className="pt-[12px] pb-[20px] text-body-medium font-body-medium font-medium text-cienGray-300 whitespace-pre-line">
							이름 : {name}
							<br />
							이메일 : {email} <br />
							권한 : {option}
						</p>
					</div>
				</div>
				{/* 모달 푸터 */}
				<div className="flex justify-end gap-3 pb-[7px] pr-[13px]">
					<button
						onClick={cancelButtonClicked}
						className="min-w-[130px] min-h-[42px] text-white bg-cienGray-700 hover:bg-cienGray-500 text-action-small font-action-small font-Medium focus:ring-4 focus:outline-none focus:ring-blue-300 px-[57px] py-[13px] text-center"
					>
						취소
					</button>
					<button
						onClick={deleteButtonClicked}
						className="min-w-[130px] min-h-[42px] text-white bg-cienRed hover:bg-[#D93648] text-action-small font-action-small font-Medium focus:ring-4 focus:outline-none focus:ring-blue-300 px-[57px] py-[13px] text-center"
					>
						삭제
					</button>
				</div>
			</div>
		</div>
	);
}

export default AccountDeleteModal;
