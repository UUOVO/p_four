import { memo, useEffect, useState } from 'react'
import { Button, Checkbox, Form, type FormProps, Input } from 'antd'
import { useNavigate } from 'react-router-dom'

import './login.scss'

type FieldType = {
	username?: string
	password?: string
	remember?: string
}

const LoginComp = memo(() => {
	const [clickLogin, setClickLogin] = useState(false)
	const navigate = useNavigate()

	const onFinish: FormProps<FieldType>['onFinish'] = (values) => {
		const { username, password, remember } = values

		if (username === '123123' && password === '123123') {
			if (remember) localStorage.setItem('token', JSON.stringify(values))
			else sessionStorage.setItem('token', JSON.stringify(values)) // 当前窗口关闭后会自动清除

			navigate('/home')
		}
	}

	const onFinishFailed: FormProps<FieldType>['onFinishFailed'] = (
		errorInfo
	) => {
		console.log('Failed:', errorInfo)
	}

	useEffect(() => {
		if (localStorage.getItem('token')) {
			navigate('/home')
		}
		if (clickLogin) {
			let timer = setTimeout(() => {
				setClickLogin(!clickLogin)
			}, 6900)
			return () => {
				clearTimeout(timer)
			}
		}
	}, [clickLogin])

	return (
		<div className='relative h-screen flex items-center justify-center'>
			<div className=' w-2/3 h-2/3 relative border-gray-400 border-2 rounded-3xl overflow-hidden'>
				<div className='absolute bg-6 w-full h-full'>
					<div className='flex items-center h-full justify-center w-2/3'>
						<Form
							name='basic'
							labelCol={{ span: 8 }}
							wrapperCol={{ span: 16 }}
							style={{ maxWidth: 500 }}
							initialValues={{ remember: true }}
							onFinish={onFinish}
							onFinishFailed={onFinishFailed}
							autoComplete='off'
						>
							<Form.Item<FieldType>
								label='用户名'
								name='username'
								rules={[{ required: true, message: '请输入用户名!' }]}
							>
								<Input />
							</Form.Item>

							<Form.Item<FieldType>
								label='密码'
								name='password'
								rules={[{ required: true, message: '请输入密码!' }]}
							>
								<Input.Password />
							</Form.Item>

							<Form.Item<FieldType>
								name='remember'
								valuePropName='checked'
								wrapperCol={{ offset: 8, span: 16 }}
							>
								<Checkbox>Remember me</Checkbox>
							</Form.Item>

							<Form.Item wrapperCol={{ offset: 8, span: 16 }}>
								<Button
									ghost
									type='dashed'
									htmlType='submit'
									styles={{
										defaultGhostColor: '#000000',
										defaultHoverBorderColor: '#1d953f',
										defaultHoverColor: '#1d953f',
									}}
								>
									Login
								</Button>
							</Form.Item>
						</Form>
					</div>
				</div>
				<div
					className='absolute right-0 w-full h-full bg-3 animateLeft z-10 flex items-end justify-end'
					style={{ animationPlayState: `${clickLogin ? 'running' : 'paused'}` }}
				>
					<img
						src='/asset/image/flybird.png'
						alt='bird'
						className='w-1/3 h-1/3'
					/>
				</div>
				<div
					className='absolute left-0 w-full h-full flex justify-start items-center bg-transparent animateRight z-10'
					style={{ animationPlayState: `${clickLogin ? 'running' : 'paused'}` }}
				>
					<div className=' flex flex-col justify-center items-center w-2/3'>
						<img src='/asset/image/glass.png' />
						<div
							className='rounded-3xl border-2 border-9 py-10 px-20'
							onClick={() => setClickLogin(!clickLogin)}
						>
							SIGN IN
						</div>
					</div>
				</div>
			</div>
		</div>
	)
})

export default LoginComp
