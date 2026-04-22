import { EmployeeFormValues, EmployeeItem, EmployeeStatus } from '@/models/nhanvien';
import { EMPLOYEE_STORAGE_KEY } from './constant';

const isBrowser = typeof window !== 'undefined';

const readStorage = (): EmployeeItem[] => {
  if (!isBrowser) return [];
  try {
    const raw = window.localStorage.getItem(EMPLOYEE_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) || [];
  } catch (error) {
    return [];
  }
};

const writeStorage = (data: EmployeeItem[]) => {
  if (!isBrowser) return;
  window.localStorage.setItem(EMPLOYEE_STORAGE_KEY, JSON.stringify(data));
};

export const getEmployeeList = (): EmployeeItem[] => {
  return readStorage();
};

export const getNextEmployeeCode = (): string => {
  const list = readStorage();
  if (!list.length) return 'NV0001';

  const maxNumber = list.reduce((max, item) => {
    const num = Number(String(item.maNhanVien).replace('NV', '')) || 0;
    return Math.max(max, num);
  }, 0);

  return `NV${String(maxNumber + 1).padStart(4, '0')}`;
};

export const canDeleteEmployee = (status: EmployeeStatus): boolean => {
  return status === EmployeeStatus.THU_VIEC || status === EmployeeStatus.DA_THOI_VIEC;
};

export const createEmployee = (payload: EmployeeFormValues): EmployeeItem => {
  const list = readStorage();
  const now = new Date().toISOString();

  const newItem: EmployeeItem = {
    id: `${Date.now()}`,
    maNhanVien: getNextEmployeeCode(),
    hoTen: payload.hoTen.trim(),
    chucVu: payload.chucVu,
    phongBan: payload.phongBan,
    luong: Number(payload.luong),
    trangThai: payload.trangThai,
    createdAt: now,
    updatedAt: now,
  };

  const newList = [newItem, ...list];
  writeStorage(newList);

  return newItem;
};

export const updateEmployee = (
  id: string,
  payload: EmployeeFormValues,
): { success: boolean; message: string } => {
  const list = readStorage();
  const index = list.findIndex((item) => item.id === id);

  if (index === -1) {
    return { success: false, message: 'Không tìm thấy nhân viên cần cập nhật' };
  }

  list[index] = {
    ...list[index],
    hoTen: payload.hoTen.trim(),
    chucVu: payload.chucVu,
    phongBan: payload.phongBan,
    luong: Number(payload.luong),
    trangThai: payload.trangThai,
    updatedAt: new Date().toISOString(),
  };

  writeStorage([...list]);

  return { success: true, message: 'Cập nhật nhân viên thành công' };
};

export const deleteEmployee = (
  id: string,
): { success: boolean; message: string } => {
  const list = readStorage();
  const found = list.find((item) => item.id === id);

  if (!found) {
    return { success: false, message: 'Không tìm thấy nhân viên' };
  }

  if (!canDeleteEmployee(found.trangThai)) {
    return {
      success: false,
      message: 'Chỉ được xóa nhân viên ở trạng thái Thử việc hoặc Đã thôi việc',
    };
  }

  const newList = list.filter((item) => item.id !== id);
  writeStorage(newList);

  return { success: true, message: 'Xóa nhân viên thành công' };
};