import { EmployeeStatus } from '@/models/nhanvien';

export const EMPLOYEE_STORAGE_KEY = 'EMPLOYEE_MANAGEMENT_DATA';

export const POSITION_OPTIONS = [
  { label: 'Nhân viên', value: 'Nhân viên' },
  { label: 'Trưởng nhóm', value: 'Trưởng nhóm' },
  { label: 'Trưởng phòng', value: 'Trưởng phòng' },
  { label: 'Giám đốc', value: 'Giám đốc' },
];

export const DEPARTMENT_OPTIONS = [
  { label: 'Nhân sự', value: 'Nhân sự' },
  { label: 'Kế toán', value: 'Kế toán' },
  { label: 'CNTT', value: 'CNTT' },
  { label: 'Kinh doanh', value: 'Kinh doanh' },
  { label: 'Marketing', value: 'Marketing' },
];

export const STATUS_OPTIONS = [
  { label: 'Thử việc', value: EmployeeStatus.THU_VIEC },
  { label: 'Đã ký hợp đồng', value: EmployeeStatus.DA_KY_HOP_DONG },
  { label: 'Nghỉ phép', value: EmployeeStatus.NGHI_PHEP },
  { label: 'Đã thôi việc', value: EmployeeStatus.DA_THOI_VIEC },
];