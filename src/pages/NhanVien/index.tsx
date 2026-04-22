import React, { useEffect, useMemo, useState } from 'react';
import { Button, Card, Col, message, Modal, Row, Table, Tag, Tooltip } from 'antd';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import './style.less';
import EmployeeFilter from './components/EmployeeFilter';
import EmployeeForm from './components/EmployeeForm';
import { EmployeeFormValues, EmployeeItem, EmployeeStatus } from '@/models/nhanvien';
import {
  canDeleteEmployee,
  createEmployee,
  deleteEmployee,
  getEmployeeList,
  getNextEmployeeCode,
  updateEmployee,
} from '@/services/NhanVien';

const statusMap: Record<EmployeeStatus, { text: string; color: string }> = {
  [EmployeeStatus.THU_VIEC]: { text: 'Thử việc', color: 'gold' },
  [EmployeeStatus.DA_KY_HOP_DONG]: { text: 'Đã ký hợp đồng', color: 'green' },
  [EmployeeStatus.NGHI_PHEP]: { text: 'Nghỉ phép', color: 'blue' },
  [EmployeeStatus.DA_THOI_VIEC]: { text: 'Đã thôi việc', color: 'red' },
};

const NhanVienPage: React.FC = () => {
  const [list, setList] = useState<EmployeeItem[]>([]);
  const [keyword, setKeyword] = useState('');
  const [chucVu, setChucVu] = useState<string | undefined>(undefined);
  const [phongBan, setPhongBan] = useState<string | undefined>(undefined);

  const [visibleForm, setVisibleForm] = useState(false);
  const [editingRecord, setEditingRecord] = useState<EmployeeItem | null>(null);

  const loadData = () => {
    setList(getEmployeeList());
  };

  useEffect(() => {
    loadData();
  }, []);

  const previewCode = useMemo(() => {
    if (editingRecord) return editingRecord.maNhanVien;
    return getNextEmployeeCode();
  }, [editingRecord, list]);

  const filteredData = useMemo(() => {
    let data = [...list];

    if (keyword.trim()) {
      const kw = keyword.trim().toLowerCase();
      data = data.filter(
        (item) =>
          item.maNhanVien.toLowerCase().includes(kw) ||
          item.hoTen.toLowerCase().includes(kw),
      );
    }

    if (chucVu) {
      data = data.filter((item) => item.chucVu === chucVu);
    }

    if (phongBan) {
      data = data.filter((item) => item.phongBan === phongBan);
    }

    data.sort((a, b) => b.luong - a.luong);

    return data;
  }, [list, keyword, chucVu, phongBan]);

  const handleOpenCreate = () => {
    setEditingRecord(null);
    setVisibleForm(true);
  };

  const handleOpenEdit = (record: EmployeeItem) => {
    setEditingRecord(record);
    setVisibleForm(true);
  };

  const handleCloseForm = () => {
    setVisibleForm(false);
    setEditingRecord(null);
  };

  const handleSubmit = (values: EmployeeFormValues) => {
    if (editingRecord) {
      const result = updateEmployee(editingRecord.id, values);
      if (result.success) {
        message.success(result.message);
        handleCloseForm();
        loadData();
      } else {
        message.error(result.message);
      }
      return;
    }

    createEmployee(values);
    message.success('Thêm mới nhân viên thành công');
    handleCloseForm();
    loadData();
  };

  const handleDelete = (record: EmployeeItem) => {
    Modal.confirm({
      title: 'Xác nhận xóa nhân viên',
      content: `Bạn có chắc chắn muốn xóa nhân viên "${record.hoTen}" không?`,
      okText: 'Xóa',
      cancelText: 'Hủy',
      onOk: () => {
        const result = deleteEmployee(record.id);
        if (result.success) {
          message.success(result.message);
          loadData();
        } else {
          message.error(result.message);
        }
      },
    });
  };

  const columns: ColumnsType<EmployeeItem> = [
    {
      title: 'Mã nhân viên',
      dataIndex: 'maNhanVien',
      key: 'maNhanVien',
      align: 'center',
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      key: 'hoTen',
    },
    {
      title: 'Chức vụ',
      dataIndex: 'chucVu',
      key: 'chucVu',
      align: 'center',
    },
    {
      title: 'Phòng ban',
      dataIndex: 'phongBan',
      key: 'phongBan',
      align: 'center',
    },
    {
      title: 'Lương',
      dataIndex: 'luong',
      key: 'luong',
      align: 'right',
      render: (value: number) => `${value.toLocaleString('vi-VN')} VNĐ`,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      key: 'trangThai',
      align: 'center',
      render: (value: EmployeeStatus) => (
        <Tag color={statusMap[value].color}>{statusMap[value].text}</Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'action',
      width: 180,
      align: 'center',
      render: (_, record) => {
        const allowDelete = canDeleteEmployee(record.trangThai);

        return (
          <>
            <Button
              className="nv-action-btn"
              type="link"
              icon={<EditOutlined />}
              onClick={() => handleOpenEdit(record)}
            >
              Sửa
            </Button>

            <Tooltip
              title={
                allowDelete
                  ? 'Xóa nhân viên'
                  : 'Chỉ được xóa khi trạng thái là Thử việc hoặc Đã thôi việc'
              }
            >
              <span>
                <Button
                  className="nv-action-btn"
                  type="link"
                  danger
                  icon={<DeleteOutlined />}
                  disabled={!allowDelete}
                  onClick={() => handleDelete(record)}
                >
                  Xóa
                </Button>
              </span>
            </Tooltip>
          </>
        );
      },
    },
  ];

  const total = list.length;
  const thuViec = list.filter((item) => item.trangThai === EmployeeStatus.THU_VIEC).length;
  const dangLam = list.filter(
    (item) => item.trangThai === EmployeeStatus.DA_KY_HOP_DONG,
  ).length;
  const nghiPhep = list.filter(
    (item) => item.trangThai === EmployeeStatus.NGHI_PHEP,
  ).length;
  const daThoiViec = list.filter(
    (item) => item.trangThai === EmployeeStatus.DA_THOI_VIEC,
  ).length;

  return (
    <div className="page-nhan-vien">
      <Row gutter={16} className="nv-stat-row">
        <Col xs={24} sm={12} md={8} lg={4}>
          <Card size="small" title="Tổng nhân viên" className="nv-stat-card">
            <div className="nv-stat-value">{total}</div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={8} lg={4}>
          <Card size="small" title="Thử việc" className="nv-stat-card">
            <div className="nv-stat-value nv-stat-value-trial">{thuViec}</div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={8} lg={5}>
          <Card size="small" title="Đã ký hợp đồng" className="nv-stat-card">
            <div className="nv-stat-value nv-stat-value-active">{dangLam}</div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={8} lg={5}>
          <Card size="small" title="Nghỉ phép" className="nv-stat-card">
            <div className="nv-stat-value nv-stat-value-leave">{nghiPhep}</div>
          </Card>
        </Col>

        <Col xs={24} sm={12} md={8} lg={6}>
          <Card size="small" title="Đã thôi việc" className="nv-stat-card">
            <div className="nv-stat-value nv-stat-value-quit">{daThoiViec}</div>
          </Card>
        </Col>
      </Row>

      <Card bordered={false} className="nv-main-card">
        <EmployeeFilter
          keyword={keyword}
          chucVu={chucVu}
          phongBan={phongBan}
          onKeywordChange={setKeyword}
          onChucVuChange={setChucVu}
          onPhongBanChange={setPhongBan}
          onReset={() => {
            setKeyword('');
            setChucVu(undefined);
            setPhongBan(undefined);
          }}
          onAdd={handleOpenCreate}
        />

        <div className="nv-table-wrap">
          <Table<EmployeeItem>
            rowKey="id"
            columns={columns}
            dataSource={filteredData}
            pagination={{ pageSize: 8, showTotal: (value) => `Tổng ${value} bản ghi` }}
            locale={{ emptyText: 'Chưa có dữ liệu nhân viên' }}
          />
        </div>
      </Card>

      <EmployeeForm
        visible={visibleForm}
        initialValues={editingRecord}
        previewCode={previewCode}
        onCancel={handleCloseForm}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default NhanVienPage;