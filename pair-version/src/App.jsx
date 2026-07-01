import { useEffect, useState } from 'react';

function App() {
	const [tasks, setTasks] = useState([]);
	const [filter, setFilter] = useState('All');
	const [taskTitle, setTaskTitle] = useState('');

	useEffect(() => {
		document.title = `Tasks (${tasks.length})`;
	}, [tasks.length]);

	// Function to add a new task to the array
	const addTask = (title) => {
		const trimmedTitle = title.trim();

		if (!trimmedTitle) {
			return;
		}

		const newTask = {
			id: Date.now(),
			title: trimmedTitle,
			completed: false,
		};

		setTasks((currentTasks) => [...currentTasks, newTask]);
		setTaskTitle('');
	};

	// Function to toggle a task's completed status by ID
	const toggleTask = (id) => {
		setTasks((currentTasks) =>
			currentTasks.map((task) =>
				task.id === id ? { ...task, completed: !task.completed } : task,
			),
		);
	};

	// Variable to store filtered tasks based on the current filter state
	const filteredTasks = tasks.filter((task) => {
		if (filter === 'Active') {
			return !task.completed;
		}

		if (filter === 'Completed') {
			return task.completed;
		}

		return true;
	});

	return (
		<main className="min-h-screen bg-slate-950 px-4 py-10 text-slate-100">
			<section className="mx-auto w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-2xl shadow-slate-950/40 backdrop-blur sm:p-8">
				<div className="mb-8 space-y-2 text-center">
					<h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
						Personal Task Manager
					</h1>
					<p className="text-sm text-slate-400">Capture tasks, filter them, and toggle progress.</p>
				</div>

				<div className="mb-6">
					<input
						type="text"
						value={taskTitle}
						onChange={(event) => setTaskTitle(event.target.value)}
						onKeyDown={(event) => {
							if (event.key === 'Enter') {
								addTask(taskTitle);
							}
						}}
						placeholder="Type a task and press Enter"
						className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30"
					/>
				</div>

				<div className="mb-6 flex flex-wrap gap-2">
					{['All', 'Active', 'Completed'].map((option) => {
						const isActive = filter === option;

						return (
							<button
								key={option}
								type="button"
								onClick={() => setFilter(option)}
								className={`rounded-full px-4 py-2 text-sm font-medium transition ${
									isActive
										? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25'
										: 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
								}`}
							>
								{option}
							</button>
						);
					})}
				</div>

				<div className="space-y-3">
					{filteredTasks.length === 0 ? (
						<div className="rounded-2xl border border-dashed border-slate-700 bg-slate-950/60 px-4 py-8 text-center text-sm text-slate-400">
							No tasks found.
						</div>
					) : (
						filteredTasks.map((task) => (
							<button
								key={task.id}
								type="button"
								onClick={() => toggleTask(task.id)}
								className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
									task.completed
										? 'border-emerald-500/30 bg-emerald-500/10 text-slate-300'
										: 'border-slate-700 bg-slate-950/60 text-white hover:border-cyan-500/40 hover:bg-slate-900'
								}`}
							>
								<span
									className={`text-sm sm:text-base ${
										task.completed ? 'line-through decoration-emerald-400/70' : ''
									}`}
								>
									{task.title}
								</span>
								<span
									className={`ml-4 rounded-full px-2.5 py-1 text-xs font-semibold ${
										task.completed ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-800 text-slate-400'
									}`}
								>
									{task.completed ? 'Completed' : 'Active'}
								</span>
							</button>
						))
					)}
				</div>
			</section>
		</main>
	);
}

export default App;
