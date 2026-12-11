import { memo, useState } from 'react'
import { Button, Form, Input } from 'antd'
import { IRowProps } from '@/steer'

interface ITableMessageProps {
	show: boolean // 是否打开弹窗
	data?: IRowProps
	onFinish: (values: any) => void
	onClose: () => void
}

export const TableMessagePop = memo((props: ITableMessageProps) => {
	const { show, data, onFinish, onClose } = props
	const [form] = Form.useForm()
	const [isRequired] = useState(!!data)

	return (
		<>
			{show ? (
				<div className='relative'>
					<div
						className='absolute right-10 top-10 text-black'
						onClick={onClose}
					>
						{' '}
						关闭
					</div>
					<Form
						form={form}
						onFinish={onFinish}
						className='py-30 flex flex-col items-center'
					>
						<Form.Item
							name='name'
							label='Name'
							rules={[
								{ required: isRequired, message: 'Please input your name!' },
							]}
						>
							<Input placeholder={data ? data.name : ''} />
						</Form.Item>
						<Form.Item
							name='age'
							label='Age'
							rules={[
								{ required: isRequired, message: 'Please input your age!' },
							]}
						>
							<Input placeholder={data ? data.age + '' : ''} />
						</Form.Item>
						<Form.Item
							name='address'
							label='Address'
							rules={[
								{ required: isRequired, message: 'Please input your address!' },
							]}
						>
							<Input placeholder={data ? data.address : ''} />
						</Form.Item>
						<Form.Item
							name='description'
							label='Description'
							rules={[
								{
									required: isRequired,
									message: 'Please input your description!',
								},
							]}
						>
							<Input placeholder={data ? data.description : ''} />
						</Form.Item>
						<Form.Item>
							<Button
								type='primary'
								htmlType='submit'
							>
								Submit
							</Button>
						</Form.Item>
					</Form>
				</div>
			) : null}
		</>
	)
})
