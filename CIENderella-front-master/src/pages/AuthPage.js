import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BasicLayout from '../layout/BasicLayout';
import Fetching from '../components/Fetching';
import FileUpload from '../components/FileUpload';
import ButtonComponent from '../components/ButtonComponent';
import colors from '../layout/color';
import AccountList from '../components/AccountList';
import AddAcountModal from '../components/AddAcountModal';
import AccountDeleteModal from '../components/AccoundDeleteModal';

function AuthPage(props) {
	const navigate = useNavigate();

	const [fetching, setFetching] = useState(false);
	const [refresh, setRefresh] = useState(false);

	const [fileUploadModal, setFileUploadModal] = useState(false);

	const [addAcountModal, setAddAcountModal] = useState(false);
	const [deleteAcountModal, setDeleteAcountModal] = useState(false);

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

						<div className="flex flex-row w-full justify-between">
							<div className="flex flex-col">
								<h2 className="text-title-small font-title-small font-bold pr-[8px] text-cienGray-100">
									동아리 회원 권한 관리
								</h2>
								<p className="text-body-medium font-body-medium font-medium text-cienGray-300 py-[12px]">
									동아리에 등록된 회원들의 CIEN 포탈 접근
									권한을 관리합니다.
								</p>
							</div>
							<div className="flex flex-row items-center justify-center gap-3">
								<ButtonComponent
									label="DB 업로드"
									onClicked={() => setFileUploadModal(true)}
									bgColor={colors.cienWhite}
									textColor={colors.cienGray100}
									width={'142px'}
									height={'40px'}
									design={
										'border-[1px] border-cienGray-300 text-action-small font-action-small font-Medium'
									}
								/>
								<ButtonComponent
									label="회원 추가"
									onClicked={() => {
										setAddAcountModal(true);
									}}
									bgColor={colors.cienWhite}
									textColor={colors.cienGray100}
									width={'142px'}
									height={'40px'}
									design={
										'border-[1px] border-cienGray-300 text-action-small font-action-small font-Medium'
									}
								/>
							</div>
						</div>

						<AccountList
							onDeleteClicked={() => {
								setDeleteAcountModal(true);
							}}
						></AccountList>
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
					onOkayButtonClicked={() => {}}
				/>
			)}

			{addAcountModal && (
				<AddAcountModal
					buttonClicked={() => {
						setAddAcountModal(false);
					}}
					setModalOpened={setAddAcountModal}
				/>
			)}

			{deleteAcountModal && (
				<AccountDeleteModal
					deleteButtonClicked={() => {
						setDeleteAcountModal(false);
					}}
					cancelButtonClicked={() => {
						setDeleteAcountModal(false);
					}}
				/>
			)}
		</div>
	);
}

export default AuthPage;
