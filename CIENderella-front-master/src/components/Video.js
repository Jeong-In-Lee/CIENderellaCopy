import React from 'react';
import colors from '../layout/color';
import ButtonComponent from './ButtonComponent';

function Video({
	id,
	orderNum,
	fileName,
	mediaType,
	image,
	uploader,
	fileSizeMB,
	uploadDateTime,
	dueDateTime,
	onExpandClicked,
	onDeleteClicked,
	editOrderMode,
	onMoveUpClicked,
	onMoveDownClicked,
}) {
	return (
		<div className="flex flex-col">
			<div className="flex flex-row min-w-[996px] min-h-[41px] p-2 gap-4">
				<div className="flex justify-center items-center min-w-[24px] min-h-[41px]">
					<p className="text-body-medium font-body-medium font-medium text-cienBlack">
						{orderNum}
					</p>
				</div>

				<div className="min-w-[73px] min-h-[41px]">
					<img src={image} alt="썸네일" />
				</div>

				<div className="flex flex-col justify-center min-w-[519px] min-h-[41px]">
					<p className="text-action-small font-action-small font-Medium text-cienBlack">
						{fileName}
					</p>
					<p className="text-body-medium font-body-medium font-medium text-cienGray-500">
						{`${fileSizeMB}MB`}
					</p>
				</div>

				<div className="flex items-center min-w-[100px] min-h-[41px]">
					<p className="text-body-medium font-body-medium font-medium text-cienBlack">
						{uploader}
					</p>
				</div>

				<div className="flex flex-col justify-center min-w-[160px] min-h-[41px]">
					<p className="text-body-medium font-body-medium font-medium text-cienBlack">
						{uploadDateTime}
					</p>
					<p className="text-body-medium font-body-medium font-medium text-cienBlack">
						{dueDateTime}
					</p>
				</div>

				<div className="flex flex-col justify-center min-w-[40px] min-h-[41px] gap-1">
					{editOrderMode ? (
						<>
							<button
								onClick={onMoveUpClicked}
								className={`rounded-[5px] flex justify-center items-center text-center border-[1px] border-cienBlack text-body-medium font-body-medium font-medium`}
								style={{
									backgroundColor: colors.cienWhite,
									color: colors.cienBlack,
									width: '40px',
									height: '20px',
								}}
							>
								앞으로
							</button>
							<button
								onClick={onMoveDownClicked}
								className={`rounded-[5px] flex justify-center items-center text-center border-[1px] border-cienBlack text-body-medium font-body-medium font-medium`}
								style={{
									backgroundColor: colors.cienWhite,
									color: colors.cienBlack,
									width: '40px',
									height: '20px',
								}}
							>
								뒤로
							</button>
						</>
					) : (
						<>
							<button
								onClick={(e) => onExpandClicked(e, id)}
								className={`rounded-[5px] flex justify-center items-center text-center border-[1px] border-cienBlack text-body-medium font-body-medium font-medium`}
								style={{
									backgroundColor: colors.cienWhite,
									color: colors.cienBlack,
									width: '40px',
									height: '20px',
								}}
							>
								연장
							</button>
							<button
								onClick={(e) => onDeleteClicked(e, id)}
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
						</>
					)}
				</div>
			</div>
			{/* 회색선 */}
			<div className="w-full h-[1px] bg-cienGray-500" />
		</div>
	);
}

export default Video;
