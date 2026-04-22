import React, { useEffect } from 'react';
import { Form, Input, InputNumber, Modal, Select } from 'antd';
import { EmployeeFormValues, EmployeeItem, EmployeeStatus } from '@/models/nhanvien';
import {
  DEPARTMENT_OPTIONS,
  POSITION_OPTIONS,
  STATUS_OPTIONS,
} from '@/services/NhanVien/constant';

interface Props {
  visible: boolean;
  loading?: boolean;
  initialValues?: EmployeeItem | null;
  previewCode: string;
  onCancel: () => void;
  onSubmit: (values: EmployeeFormValues) => void;
}

const nameRegex = /^[A-Za-zÀ-ỹ\s]+$/;

const EmployeeForm: React.FC<Props> = ({
  visible,
  loading,
  initialValues,
  previewCode,
  onCancel,
  onSubmit,
}) => {
  const [form] = Form.useForm<EmployeeFormValues>();

  useEffect(() => {
    if (!visible) return;

    if (initialValues) {
      form.setFieldsValue({
        hoTen: initialValues.hoTen,
        chucVu: initialValues.chucVu,
        phongBan: initialValues.phongBan,
        luong: initialValues.luong,
        trangThai: initialValues.trangThai,
      });
    } else {
      form.resetFields();
      form.setFieldsValue({
        trangThai: EmployeeStatus.THU_VIEC,
      });
    }
  }, [visible, initialValues, form]);

  return (
    <Modal
      visible={visible}
      title={initialValues ? 'Chỉnh sửa nhân viên' : 'Thêm mới nhân viên'}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={loading}
      destroyOnClose
      maskClosable={false}
      okText={initialValues ? 'Cập nhật' : 'Thêm mới'}
      cancelText="Đóng"
    >
      <Form form={form} layout="vertical" onFinish={onSubmit}>
        <Form.Item label="Mã nhân viên">
          <Input value={initialValues?.maNhanVien || previewCode} disabled />
        </Form.Item>

        <Form.Item
          label="Họ tên"
          name="hoTen"
          rules={[
            { required: true, message: 'Không được để trống họ tên' },
            { max: 50, message: 'Họ tên tối đa 50 ký tự' },
            {
              validator: (_, value) => {
                if (!value) return Promise.resolve();
                if (!nameRegex.test(String(value).trim())) {
                  return Promise.reject(
                    new Error('Họ tên không được chứa số hoặc ký tự đặc biệt'),
                  );
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <Input placeholder="Nhập họ tên nhân viên" />
        </Form.Item>

        <Form.Item
          label="Chức vụ"
          name="chucVu"
          rules={[{ required: true, message: 'Vui lòng chọn chức vụ' }]}
        >
          <Select placeholder="Chọn chức vụ">
            {POSITION_OPTIONS.map((item) => (
              <Select.Option key={item.value} value={item.value}>
                {item.label}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label="Phòng ban"
          name="phongBan"
          rules={[{ required: true, message: 'Vui lòng chọn phòng ban' }]}
        >
          <Select placeholder="Chọn phòng ban">
            {DEPARTMENT_OPTIONS.map((item) => (
              <Select.Option key={item.value} value={item.value}>
                {item.label}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          label="Lương"
          name="luong"
          rules={[
            { required: true, message: 'Vui lòng nhập lương' },
            {
              validator: (_, value) => {
                if (value === undefined || value === null || value === '') {
                  return Promise.resolve();
                }
                if (Number(value) < 0) {
                  return Promise.reject(new Error('Lương phải lớn hơn hoặc bằng 0'));
                }
                return Promise.resolve();
              },
            },
          ]}
        >
          <InputNumber
            style={{ width: '100%' }}
            min={0}
            placeholder="Nhập lương"
            formatter={(value) =>
              String(value || '').replace(/\B(?=(\d{3})+(?!\d))/g, ',')
            }
            parser={(value) => Number(String(value || '').replace(/,/g, ''))}
          />
        </Form.Item>

        <Form.Item
          label="Trạng thái"
          name="trangThai"
          rules={[{ required: true, message: 'Vui lòng chọn trạng thái' }]}
        >
          <Select placeholder="Chọn trạng thái">
            {STATUS_OPTIONS.map((item) => (
              <Select.Option key={item.value} value={item.value}>
                {item.label}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EmployeeForm;