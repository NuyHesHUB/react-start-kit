import { useForm } from 'react-hook-form';
import styles from './scss/HookForm.module.scss';

type FormValues = {
  name: string;
  email: string;
};

function HookFormSample() {
	const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
	const onSubmit = (data: FormValues) => {
		alert(JSON.stringify(data));
	};

	return (
		<form className={styles.formContainer} onSubmit={handleSubmit(onSubmit)}>
			<div className={styles.formGroup}>
				<label>이름</label>
				<input {...register('name', { required: '이름을 입력하세요' })} />
				{errors.name && <span>{errors.name.message}</span>}
			</div>
			<div className={styles.formGroup}>
				<label>이메일</label>
				<input {
					...register('email', { 
						required: '이메일을 입력하세요',
						pattern: {
							value: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/,
							message: '올바른 이메일 형식을 입력하세요'
						}
					})
				} />
				{errors.email && <span>{errors.email.message}</span>}
			</div>
			<button type="submit">제출</button>
		</form>
	);
}

export default HookFormSample;