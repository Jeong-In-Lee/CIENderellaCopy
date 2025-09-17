import React from 'react';
import Account from './Account';
const SERVER = process.env.REACT_APP_API_SERVER_HOST;

function AccountList({
	mediaList,
	editOrderMode,
	onExpandClicked,
	onDeleteClicked,
	onMoveUpClicked,
	onMoveDownClicked,
}) {
	return (
		<div className="flex flex-col min-w-[996px] h-auto pt-[24px]">
			<div className=" flex flex-col">
				{/* 회색선 */}
				<div className="w-full h-[1px] bg-cienGray-500" />

				<div className="flex flex-row min-w-[996px] min-h-[16px] p-2 gap-4">
					<div className="flex items-center min-w-[150px] min-h-[16px]">
						<p className="text-body-medium font-body-medium font-medium text-cienGray-500">
							이름/학과
						</p>
					</div>
					<div className="flex flex-col justify-center min-w-[680px] min-h-[16px]">
						<p className=" text-body-medium font-body-medium font-medium text-cienGray-500">
							이메일
						</p>
					</div>
					<div className="flex items-center min-w-[100px] min-h-[16px]">
						<p className="text-body-medium font-body-medium font-medium text-cienGray-500">
							권한등급
						</p>
					</div>
					<div className="flex flex-col justify-center min-w-[40px] min-h-[16px] gap-1"></div>
				</div>

				{/* 회색선 */}
				<div className="w-full h-[1px] bg-cienGray-500" />

				<div className="flex flex-col ">
					<Account onDeleteClicked={onDeleteClicked}></Account>
					<Account onDeleteClicked={onDeleteClicked}></Account>
					<Account onDeleteClicked={onDeleteClicked}></Account>
					<Account onDeleteClicked={onDeleteClicked}></Account>
				</div>
			</div>
		</div>
	);
}

export default AccountList;
