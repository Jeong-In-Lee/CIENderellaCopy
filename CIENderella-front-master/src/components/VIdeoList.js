import React from 'react';
import Video from './Video';
const SERVER = process.env.REACT_APP_API_SERVER_HOST;

function VideoList({
	mediaList,
	editOrderMode,
	onExpandClicked,
	onDeleteClicked,
	onMoveUpClicked,
	onMoveDownClicked,
	imageUrlList,
}) {
	const formatDateTime = (isoString) => {
		const date = new Date(isoString);
		return new Intl.DateTimeFormat('ko-KR', {
			year: 'numeric',
			month: '2-digit',
			day: '2-digit',
			hour: '2-digit',
			minute: '2-digit',
			hour12: true, // 12시간제(오전/오후)
		}).format(date);
	};

	return (
		<div className="flex flex-col min-w-[996px] h-auto pt-[24px]">
			<div className=" flex flex-col">
				{/* 회색선 */}
				<div className="w-full h-[1px] bg-cienGray-500" />

				<div className="flex flex-row min-w-[996px] min-h-[16px] p-2 gap-4">
					<div className="flex justify-center items-center min-w-[24px] min-h-[16px]">
						<p className="text-body-medium font-body-medium font-medium text-cienGray-500">
							순서
						</p>
					</div>
					<div className="min-w-[73px] min-h-[16px]"></div>
					<div className="flex flex-col justify-center min-w-[519px] min-h-[16px]">
						<p className=" text-body-medium font-body-medium font-medium text-cienGray-500">
							파일명 / 크기
						</p>
					</div>
					<div className="flex items-center min-w-[100px] min-h-[16px]">
						<p className="text-body-medium font-body-medium font-medium text-cienGray-500">
							작성자
						</p>
					</div>
					<div className="flex flex-col justify-center min-w-[160px] min-h-[16px]">
						<p className="text-body-medium font-body-medium font-medium text-cienGray-500">
							업로드 / 만료 일시
						</p>
					</div>
					<div className="flex flex-col justify-center min-w-[40px] min-h-[16px] gap-1"></div>
				</div>

				{/* 회색선 */}
				<div className="w-full h-[1px] bg-cienGray-500" />
			</div>

			{mediaList.map((media) => (
				<Video
					key={media.id}
					id={media.id}
					orderNum={media.orderNum}
					fileName={media.fileName}
					mediaType={media.mediaType}
					image={imageUrlList[media.id] || ''}
					uploader={media.uploader}
					fileSizeMB={media.fileSizeMB}
					uploadDateTime={formatDateTime(media.uploadDateTime)}
					dueDateTime={formatDateTime(media.dueDateTime)}
					editOrderMode={editOrderMode}
					onExpandClicked={(e) => {
						onExpandClicked(e, media.id);
					}}
					onDeleteClicked={(e) => {
						onDeleteClicked(e, media.id);
					}}
					onMoveUpClicked={(e) => {
						onMoveUpClicked(media.id);
					}}
					onMoveDownClicked={(e) => {
						onMoveDownClicked(media.id);
					}}
				/>
			))}
		</div>
	);
}

export default VideoList;
