import React from 'react';
import PropTypes from 'prop-types';

const CheckBox = ({
	id,
	label,
	checked,
	onCheckChanged,
	editable,
	deleteClicked,
}) => {
	return (
		<div className="flex felx-row items-center mb-4 justify-between">
			<div className="flex flex-row items-center">
				<input
					disabled={!editable}
					id={id}
					type="checkbox"
					checked={checked}
					onChange={onCheckChanged}
					className="w-4 h-4 accent-dodgeBlue  text-blue-600 bg-gray-100 border-gray-300 rounded-sm focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
				/>
				<label
					htmlFor={id}
					className="ms-[6px] text-sm font-mediium text-gray-900 dark:text-gray-300 "
				>
					{label}
				</label>
			</div>
			{editable && (
				<div>
					<p
						onClick={deleteClicked}
						className="text-body-medium font-body-medium font-medium text-cienGray-700"
					>
						삭제
					</p>
				</div>
			)}
		</div>
	);
};

CheckBox.propTypes = {
	id: PropTypes.string.isRequired,
	label: PropTypes.string,
	checked: PropTypes.bool,
	onChanged: PropTypes.func,
	editable: PropTypes.bool,
	deleteClicked: PropTypes.func,
};

export default CheckBox;
