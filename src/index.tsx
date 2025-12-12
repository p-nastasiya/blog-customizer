import { createRoot } from 'react-dom/client';
import { StrictMode, CSSProperties, useState } from 'react';
import clsx from 'clsx';

import { Article } from './components/article/Article';
import { ArticleParamsForm } from './components/article-params-form/ArticleParamsForm';
import { ArticleStateType, defaultArticleState } from './constants/articleProps';

import './styles/index.scss';
import styles from './styles/index.module.scss';

const domNode = document.getElementById('root') as HTMLDivElement;
const root = createRoot(domNode);

const App = () => {
	const [articleState, setArticleState] = useState<ArticleStateType>(defaultArticleState);

	const applyArticleState = (newState: ArticleStateType) => {
		setArticleState(newState);

		// Применяем CSS-переменные
		document.documentElement.style.setProperty('--font-family', newState.fontFamilyOption.value);
		document.documentElement.style.setProperty('--font-size', newState.fontSizeOption.value);
		document.documentElement.style.setProperty('--font-color', newState.fontColor.value);
		document.documentElement.style.setProperty('--container-width', newState.contentWidth.value);
		document.documentElement.style.setProperty('--bg-color', newState.backgroundColor.value);
	};

	return (
		<main
			className={clsx(styles.main)}
			style={
				{
					'--font-family': articleState.fontFamilyOption.value, // Используем articleState
					'--font-size': articleState.fontSizeOption.value,     // Используем articleState
					'--font-color': articleState.fontColor.value,         // Используем articleState
					'--container-width': articleState.contentWidth.value, // Используем articleState
					'--bg-color': articleState.backgroundColor.value,     // Используем articleState
				} as CSSProperties
			}>
			<ArticleParamsForm
				currentState={articleState}
				onApply={applyArticleState} />
			<Article />
		</main>
	);
};

root.render(
	<StrictMode>
		<App />
	</StrictMode>
);
