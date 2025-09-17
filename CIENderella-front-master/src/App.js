import { RouterProvider } from 'react-router-dom';
import root from './router/root';

function App() {
	return (
		<div className="min-h-screen bg-dynamic">
			<RouterProvider router={root} />
		</div>
	);
}

export default App;
