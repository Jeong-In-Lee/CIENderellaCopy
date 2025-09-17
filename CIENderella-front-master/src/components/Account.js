import React from 'react';
import colors from '../layout/color';
import ButtonComponent from './ButtonComponent';

function Account({ id, onDeleteClicked }) {
	return (
		<div className="flex flex-col">
			<div className="flex flex-row min-w-[996px] min-h-[41px] p-2 gap-4">
				<div className="flex flex-col justify-center min-w-[150px] min-h-[41px]">
					<p className="text-action-small font-action-small font-Medium text-cienBlack">
						홍길동
					</p>
					<p className="text-body-medium font-body-medium font-medium text-cienGray-500">
						고전문학과
					</p>
				</div>

				<div className="flex flex-col justify-center min-w-[680px] min-h-[41px]">
					<p className="text-body-medium font-body-medium font-medium text-cienBlack">
						asdf@naver.com
					</p>
				</div>

				<div className="flex items-center min-w-[100px] min-h-[41px]">
					<p className="text-body-medium font-body-medium font-medium text-cienBlack">
						마스터
					</p>
				</div>

				<div className="flex flex-col justify-center min-w-[40px] min-h-[41px] gap-1">
					<button
						onClick={(e) => {}}
						className={`rounded-[5px] flex justify-center items-center text-center border-[1px] border-cienBlack text-body-medium font-body-medium font-medium`}
						style={{
							backgroundColor: colors.cienWhite,
							color: colors.cienBlack,
							width: '40px',
							height: '20px',
						}}
					>
						수정
					</button>
					<button
						onClick={onDeleteClicked}
						className={`rounded-[5px] flex justify-center items-center text-center border-[1px] border-cienRed text-body-medium font-body-medium font-medium`}
						style={{
							backgroundColor: colors.cienWhite,
							color: colors.cienRed,
							width: '40px',
							height: '20px',
						}}
					>
						삭제
					</button>
				</div>
			</div>
			{/* 회색선 */}
			<div className="w-full h-[1px] bg-cienGray-500" />
		</div>
	);
}

export default Account;
