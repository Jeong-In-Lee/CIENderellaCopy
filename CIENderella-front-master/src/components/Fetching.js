import { Spinner } from 'react-rainbow-components';

function Fetching() {
	return (
		<div className="fixed top-0 left-0 z-[1055] flex h-full w-full  justify-center bg-black bg-opacity-20">
			<div className="rainbow-p-vertical_xx-large">
				<div className="flex flex-col items-center justify-center h-screen">
					<Spinner size="large" isVisible={true} />
				</div>
			</div>
		</div>
	);
}

export default Fetching;
