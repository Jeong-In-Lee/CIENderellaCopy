import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import BasicLayout from '../layout/BasicLayout';
import ButtonComponent from '../components/ButtonComponent';
import SmallModal from '../components/SmallModal';
import colors from '../layout/color';
import CustomInput from '../components/CustomInput';
import VideoList from '../components/VIdeoList';
import FileUpload from '../components/FileUpload';
import { videoConfigInitial } from '../api/data';
import {
	deleteMedia,
	getMedia,
	getMediaList,
	getVideoConfig,
	patchVideoConfig,
	postExpand,
	postMedia,
	postOrderMoveDown,
	postOrderMoveUp,
} from '../api/api';
import Fetching from '../components/Fetching';

function KioskPage(props) {
	const navigate = useNavigate();

	const [fileUploadModal, setFileUploadModal] = useState(false);

	const [photoSec, setPhotoSec] = useState(5);
	const [isPhotoSecValid, setIsPhotoSecValid] = useState(true);
	const [videoSec, setVideoSec] = useState(20);
	const [isVideoSecValid, setIsVideoSecValid] = useState(true);
	const validateNum = (value, id) => {
		const numericValue = Number(value); // 문자열을 숫자로 변환
		const isValid =
			Number.isInteger(numericValue) && numericValue >= 0 && value !== '';

		if (id == 'photoSec') {
			setIsPhotoSecValid(isValid);
		} else if (id == 'videoSec') {
			setIsVideoSecValid(isValid);
		} else {
			setIsRecommendNumValid(isValid);
		}
	};

	// const [orderChanged, setOrderChanged] = useState(false);
	// // useEffect(() => {
	// // 	setOrderChanged(title !== '' || body !== '');
	// // }, [title, body]);

	const [recommendNum, setRecommendNum] = useState(0);
	const [isRecommendNumValid, setIsRecommendNumValid] = useState(true);

	const [editOrderMode, setEditOrderMode] = useState(false);

	const [fetching, setFetching] = useState(false);
	const [refresh, setRefresh] = useState(false);

	const [mediaList, setMediaList] = useState([]);
	const [imageUrlList, setImageUrlList] = useState({});

	//----------------api 관련 함수들------------------

	//videoConfig 관련
	useEffect(() => {
		setFetching(true);
		getVideoConfig().then((data) => {
			// setVideoConfigs(data.data);
			setPhotoSec(data.data.photoDisplayTime);
			setVideoSec(data.data.videoMaxDisplayTime);
			setRecommendNum(data.data.discordLikeThreshold);
		});
		setFetching(false);
	}, [refresh]);

	// 썸네일 리스트 비동기로 받아옴.
	useEffect(() => {
		if (!mediaList.length) return;

		setFetching(true);

		async function fetchImages() {
			const newUrls = {};
			for (const media of mediaList) {
				newUrls[media.id] = await getMedia(media);
			}
			setImageUrlList(newUrls);
			setFetching(false);
		}

		fetchImages();
	}, [mediaList]);

	const onVideoConfigChanged = async (e) => {
		try {
			setFetching(true);
			await patchVideoConfig({
				photoDisplayTime: photoSec,
				videoMaxDisplayTime: videoSec,
				discordLikeThreshold: recommendNum,
			});
			setRefresh(!refresh);
		} catch (error) {
			console.error('configs 수정 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
	};

	//media 관련
	useEffect(() => {
		setFetching(true);
		getMediaList().then((data) => {
			setMediaList(data);
		});
		setFetching(false);
	}, [refresh]);

	const handleDeleteMedia = async (e, id) => {
		try {
			setFetching(true);
			await deleteMedia(id);
			setRefresh(!refresh);
		} catch (error) {
			console.error('메디아 삭제 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
	};

	const handleExpandMediaData = async (e, id) => {
		try {
			setFetching(true);
			await postExpand(id);
			setRefresh(!refresh);
		} catch (error) {
			console.error('메디아 기한 연장 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
	};

	const handlePostMedia = async (file) => {
		const uploader = '테스트';
		try {
			setFetching(true);
			await postMedia(file, uploader);
			setRefresh(!refresh);
		} catch (error) {
			console.error('media 업로드 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
		setFileUploadModal(false);
	};

	const handleOrderMoveUp = async (id) => {
		try {
			setFetching(true);
			await postOrderMoveUp(id);
			setRefresh(!refresh);
		} catch (error) {
			console.error('메디아 순서 이동(up) 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
	};

	const handleOrderMoveDown = async (id) => {
		try {
			setFetching(true);
			await postOrderMoveDown(id);
			setRefresh(!refresh);
		} catch (error) {
			console.error('메디아 순서 이동(down) 중 오류 발생:', error);
		} finally {
			setFetching(false);
		}
	};

	return (
		<div className="flex max-w-[1012px] min-h-screen">
			{fetching && <Fetching />}
			<div className="grid grid-cols-[1fr_4fr] bg-backGroundColor justify-center">
				{/* 사이드바 */}
				<div className="flex">
					<BasicLayout navigate={navigate} />
				</div>

				{/* 오른쪽 컨텐츠 */}
				<main className="grid grid-rows-[auto_1fr_auto] pt-[152px] min-h-screen">
					{/* 하얀 컨테이너 영역 */}
					<section className="bg-cienWhite rounded-2xl shadow-md px-[20px] py-[32px] flex flex-col h-full">
						<div>
							<h2 className="text-title-medium font-title-medium font-bold text-cienGray-100">
								키오스크 관리
							</h2>
						</div>

						{/* 회색줄 */}
						<div className="flex w-full h-[1px] bg-gray-300 my-[24px]" />

						<div>
							<h2 className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
								갤러리 미디어 재생 시간
							</h2>
							<p className="text-body-medium font-body-medium font-medium text-cienGray-300 py-[12px]">
								키오스크의 갤러리에 보여질 사진과 영상의 재생
								시간을 관리합니다.
								<br /> 영상의 길이가 최대 재생시간을 넘어가는
								경우, 다음 미디어로 전환됩니다.
								<br /> 입력 단위는 초 입니다. (ex 1, 21)
							</p>
						</div>

						<div className="flex flex-row justify-start">
							<div className="items-center flex flex-row gap-[12px]">
								<p className="text-body-medium font-body-medium font-medium text-cienGray-100">
									사진 재생시간
								</p>
								<CustomInput
									id="photoSec"
									type="number"
									placeHolder={5}
									value={photoSec}
									setValue={setPhotoSec}
									isValid={isPhotoSecValid}
									onValidate={validateNum}
									onBlur={onVideoConfigChanged}
								/>
							</div>
							<div className="items-center flex flex-row pl-[20px] gap-[12px]">
								<p className="text-body-medium font-body-medium font-medium text-cienGray-100">
									영상 최대 재생시간
								</p>
								<CustomInput
									id="videoSec"
									type="number"
									placeHolder={20}
									value={videoSec}
									setValue={setVideoSec}
									isValid={isVideoSecValid}
									onValidate={validateNum}
									onBlur={onVideoConfigChanged}
								/>
							</div>
						</div>

						{/* 디스코드 추천 수 설정 */}
						<div className="pt-[24px]">
							<h2 className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
								디스코드 추천 수 설정
							</h2>
							<p className="text-body-medium font-body-medium font-medium text-cienGray-300 py-[12px]">
								디스코드에서 미디어가 받은 추천 수가 아래 설정값
								이상일 때 갤러리 앨범에 자동으로 저장됩니다.
							</p>
						</div>

						<div className="items-center flex flex-row gap-3">
							<p className="text-body-medium font-body-medium font-medium text-cienGray-100">
								추천 수
							</p>
							<CustomInput
								id="recommendNum"
								type="number"
								placeHolder={5}
								value={recommendNum}
								setValue={setRecommendNum}
								isValid={isRecommendNumValid}
								onValidate={validateNum}
								onBlur={onVideoConfigChanged}
							/>
						</div>

						{/* 갤러리 관리 */}
						<div className="flex flex-row justify-between pt-[24px] gap-3">
							<div className="flex flex-col ">
								<h2 className="min-w-[704px] text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
									갤러리 앨범
								</h2>
								<p className="text-body-medium font-body-medium font-medium text-cienGray-300 py-[12px]">
									키오스크의 갤러리에 보여질 사진과 영상을
									관리합니다.
									<br /> 업로드 가능한 파일의 용량은 최대 15MB
									입니다.
								</p>
							</div>
							<div className="flex flex-row items-end gap-3">
								<ButtonComponent
									label="미디어 업로드"
									onClicked={() => setFileUploadModal(true)}
									bgColor={colors.cienNeonBlue500}
									textColor={colors.cienWhite}
									width={'142px'}
									height={'40px'}
									design="text-action-small font-action-small font-Medium"
								/>
								<ButtonComponent
									label={
										editOrderMode
											? '순서 변경 완료'
											: '순서 변경'
									}
									onClicked={() =>
										setEditOrderMode(!editOrderMode)
									}
									bgColor={
										editOrderMode
											? colors.cienNeonBlue500
											: colors.cienWhite
									}
									textColor={
										editOrderMode
											? colors.cienWhite
											: colors.cienGray100
									}
									width={'142px'}
									height={'40px'}
									design={
										editOrderMode
											? 'text-action-small font-action-small font-Medium'
											: 'border-[1px] border-cienGray-300 text-action-small font-action-small font-Medium'
									}
								/>
							</div>
						</div>

						<VideoList
							mediaList={mediaList}
							editOrderMode={editOrderMode}
							onDeleteClicked={handleDeleteMedia}
							onExpandClicked={handleExpandMediaData}
							onMoveDownClicked={handleOrderMoveDown}
							onMoveUpClicked={handleOrderMoveUp}
							imageUrlList={imageUrlList}
						/>
					</section>

					{/* 하단 버튼 영역 */}
					<footer className="flex flex-row justify-between pt-[16px]">
						<div>
							<p className="text-body-medium font-body-medium font-medium text-cienGray-500">
								최종 저장 : 2025.02.10. 15:48 / 홍길동
							</p>
						</div>
						<div className="flex flex-row gap-4">
							<ButtonComponent
								label="새로고침"
								onClicked={() => {
									window.location.reload();
								}}
								bgColor={colors.cienWhite}
								textColor={colors.cienGray100}
								width={'142px'}
								height={'40px'}
								design="border-[1px] border-cienGray-300 text-action-small font-action-small font-Medium"
							/>
						</div>
					</footer>
				</main>
			</div>
			{fileUploadModal && (
				<FileUpload
					onCancelButtonClicked={() => {
						setFileUploadModal(false);
					}}
					onOkayButtonClicked={handlePostMedia}
				/>
			)}
		</div>
	);
}

export default KioskPage;
