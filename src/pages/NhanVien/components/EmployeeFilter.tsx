import React from 'react';
import { Button, Input, Select } from 'antd';
import { PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import { DEPARTMENT_OPTIONS, POSITION_OPTIONS } from '@/services/NhanVien/constant';

interface Props {
  keyword: string;
  chucVu?: string;
  phongBan?: string;
  onKeywordChange: (value: string) => void;
  onChucVuChange: (value?: string) => void;
  onPhongBanChange: (value?: string) => void;
  onAdd: () => void;
  onReset: () => void;
}

const EmployeeFilter: React.FC<Props> = ({
  keyword,
  chucVu,
  phongBan,
  onKeywordChange,
  onChucVuChange,
  onPhongBanChange,
  onAdd,
  onReset,
}) => {
  return (
    <div className="nv-filter-wrap">
      <div className="nv-filter-left">
        <Input
          className="nv-keyword-input"
          placeholder="Tìm theo mã hoặc họ tên"
          value={keyword}
          onChange={(e) => onKeywordChange(e.target.value)}
          allowClear
        />

        <Select
          className="nv-select-filter"
          placeholder="Lọc theo chức vụ"
          value={chucVu}
          onChange={onChucVuChange}
          allowClear
        >
          {POSITION_OPTIONS.map((item) => (
            <Select.Option key={item.value} value={item.value}>
              {item.label}
            </Select.Option>
          ))}
        </Select>

        <Select
          className="nv-select-filter"
          placeholder="Lọc theo phòng ban"
          value={phongBan}
          onChange={onPhongBanChange}
          allowClear
        >
          {DEPARTMENT_OPTIONS.map((item) => (
            <Select.Option key={item.value} value={item.value}>
              {item.label}
            </Select.Option>
          ))}
        </Select>

        <Button icon={<ReloadOutlined />} onClick={onReset}>
          Reset
        </Button>
      </div>

      <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
        Thêm nhân viên
      </Button>
    </div>
  );
};

export default EmployeeFilter;