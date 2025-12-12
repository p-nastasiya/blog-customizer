import { useEffect, useRef, useState } from 'react';
import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { Text } from 'src/ui/text';
import { Select } from 'src/ui/select';
import { Separator } from 'src/ui/separator';
import { RadioGroup } from 'src/ui/radio-group';

import styles from './ArticleParamsForm.module.scss';
import {
	ArticleStateType,
	backgroundColors,
	fontFamilyOptions,
	fontSizeOptions,
	fontColors,
	contentWidthArr,
	defaultArticleState,
	OptionType
}
	from 'src/constants/articleProps';

interface ArticleParamsFormProps {
	currentState: ArticleStateType;
	onApply: (state: ArticleStateType) => void;
}

export const ArticleParamsForm = ({
	currentState,
	onApply
}: ArticleParamsFormProps) => {

	const [isOpen, setIsOpen] = useState(false);
	const [formState, setFormState] = useState<ArticleStateType>(currentState);
	const sidebarRef = useRef<HTMLDivElement>(null);


	// Закрытие по клику вне сайдбара
	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (sidebarRef.current &&
				!sidebarRef.current.contains(event.target as Node) && isOpen
			) {
				setIsOpen(false);
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, [isOpen]);

	const toggleSidebar = () => {
		setIsOpen(!isOpen);
	};

	// Обработчик Apply
	const handleApply = (e: React.FormEvent) => {
		e.preventDefault();
		onApply(formState);
		setIsOpen(false);
	};

	// Обработчик Reset
	const handleReset = () => {
		// Сбрасываем форму к дефолтным настройкам
		setFormState(defaultArticleState);
		onApply(defaultArticleState);
	};

	// Обработчики изменения полей
	const handlers = {
		fontFamily: (option: OptionType) => setFormState(prev => ({ ...prev, fontFamilyOption: option })),
		fontSize: (option: OptionType) => setFormState(prev => ({ ...prev, fontSizeOption: option })),
		fontColor: (option: OptionType) => setFormState(prev => ({ ...prev, fontColor: option })),
		backgroundColor: (option: OptionType) => setFormState(prev => ({ ...prev, backgroundColor: option })),
		contentWidth: (option: OptionType) => setFormState(prev => ({ ...prev, contentWidth: option })),
	};

	interface FormGroupProps {
		label: string;
		children: React.ReactNode;
	}

	const FormGroup = ({ label, children }: FormGroupProps) => (
		<div className={styles.formGroup}>
			<Text size={12} weight={800} uppercase>{label}</Text>
			{children}
		</div>
	);

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={toggleSidebar} />
			<aside className={`${styles.container} ${isOpen ? styles.container_open : ''}`} ref={sidebarRef}>
				<form className={styles.form} onSubmit={handleApply}>
					<div>
						<Text as="h2" size={31} weight={800} uppercase>
							ЗАДАЙТЕ ПАРАМЕТРЫ
						</Text>
					</div>

					<div className={styles.formContent}>

						{/* Выбор шрифта */}
						<FormGroup label={''}>
							<Select
								selected={formState.fontFamilyOption}
								options={fontFamilyOptions}
								onChange={handlers.fontFamily}
								title="Шрифт"
							/>
						</FormGroup>
					</div>
					{/* Размер шрифта */}
					<div className={styles.formContent}>
						<RadioGroup
							name={'fontSize'}
							selected={formState.fontSizeOption}
							options={fontSizeOptions}
							onChange={handlers.fontSize}
							title="размер шрифта" />
					</div>

					{/* Цвет шрифта */}
					<div className={styles.formContent}>
						<Select
							options={fontColors}
							selected={formState.fontColor}
							onChange={handlers.fontColor}
							title="цвет шрифта"
						/>
					</div>

					<Separator />

					{/* Цвет фона */}
					<div className={styles.formContent}>
						<Select
							options={backgroundColors}
							selected={formState.backgroundColor}
							onChange={handlers.backgroundColor}
							title="цвет фона"
						/>
					</div>

					<Separator />

					{/* Ширина контента */}
					<div className={styles.formGroup}>
						<Select
							selected={formState.contentWidth}
							options={contentWidthArr}
							onChange={handlers.contentWidth}
							title="ширина контента"
						/>
					</div>

					<div className={styles.bottomContainer}>
						<Button title='Сбросить' htmlType='reset' type='clear' onClick={handleReset} />
						<Button title='Применить' htmlType='submit' type='apply' />
					</div>
				</form>
			</aside>
		</>
	);
};
