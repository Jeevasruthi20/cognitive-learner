import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const slugToPath = {
	attention: 'attention.html',
	patterndrop: 'patterndrop.html',
	multiply: 'multiply.html',
	bodyparts: 'bodyparts.html',
	maze: 'maze.html',
	mazelevels: 'maze-levels.html',
	lettermatch: 'lettermatch.html',
	patternmatch: 'patternmatch.html',
	visualquiz: 'visual-quiz.html',
	mathai: 'math-ai-game.html',
	fruitcounting: 'fruit-counting-levels.html',
	pictoword: 'pictoword.html',
	multiplygame: 'multiply-game.html',
	reason: 'reason.html',
	'spot-the-difference': 'spot-the-difference.html',
	// Sudoku (note: slug used in HomePage is 'suduko')
	suduko: 'suduko.html'
};

const prettyName = (slug) => {
	return (
		slug === 'visualquiz' ? 'Visual Quiz' :
		slug === 'mathai' ? 'Math AI Game' :
		slug === 'fruitcounting' ? 'Fruit Counting' :
		slug === 'multiplygame' ? 'Multiplication Game' :
		slug === 'spot-the-difference' ? 'Spot the Difference' :
		slug === 'suduko' ? 'Sudoku' :
		slug.charAt(0).toUpperCase() + slug.slice(1)
	);
};

const GameFrame = () => {
	const navigate = useNavigate();
	const { slug } = useParams();
	const [authorized, setAuthorized] = useState(false);

	useEffect(() => {
		const token = localStorage.getItem('token');
		const userId = localStorage.getItem('userId');
		if (!token || !userId) {
			navigate('/login', { replace: true });
		} else {
			setAuthorized(true);
		}
	}, [navigate]);

	const relPath = useMemo(() => slugToPath[slug], [slug]);
	if (!relPath) {
		return (
			<div style={{ padding: 24 }}>
				<h2>Game not found</h2>
				<button onClick={() => navigate('/')}>Go Home</button>
			</div>
		);
	}

	const url = `/${relPath}`;

	if (!authorized) {
		return <div style={{ padding: 24 }}>Loading…</div>;
	}

	return (
		<div style={{ height: '100vh', display: 'flex', flexDirection: 'column', background: '#0b1220' }}>
			<div style={{
				display: 'flex', alignItems: 'center', justifyContent: 'space-between',
				padding: '10px 14px', background: '#111827', color: 'white',
				position: 'sticky', top: 0, zIndex: 50
			}}>
				<div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
					<button onClick={() => navigate(-1)} style={{
						background: '#374151', color: 'white', border: 'none', borderRadius: 8,
						padding: '6px 10px', cursor: 'pointer'
					}}>← Back</button>
					<div style={{ fontWeight: 700 }}>{prettyName(slug)}</div>
				</div>
				<a href={url} target="_blank" rel="noreferrer" style={{
					background: '#2563eb', color: 'white', textDecoration: 'none',
					padding: '6px 10px', borderRadius: 8
				}}>Open in new tab</a>
			</div>
			<iframe title={prettyName(slug)} src={url} style={{ flex: 1, border: 'none', background: 'white' }} />
		</div>
	);
};

export default GameFrame;


