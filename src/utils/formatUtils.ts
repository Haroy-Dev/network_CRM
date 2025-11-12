// 전화번호 포맷팅 (010-1234-5678)
export const formatPhoneNumber = (value: string): string => {
  const numbers = value.replace(/[^\d]/g, '');
  
  if (numbers.length <= 3) {
    return numbers;
  } else if (numbers.length <= 7) {
    return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
  } else if (numbers.length <= 11) {
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7)}`;
  } else {
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 7)}-${numbers.slice(7, 11)}`;
  }
};

// 주민등록번호 포맷팅 (123456-1234567)
export const formatResidentNumber = (value: string): string => {
  const numbers = value.replace(/[^\d]/g, '');
  
  if (numbers.length <= 6) {
    return numbers;
  } else if (numbers.length <= 13) {
    return `${numbers.slice(0, 6)}-${numbers.slice(6)}`;
  } else {
    return `${numbers.slice(0, 6)}-${numbers.slice(6, 13)}`;
  }
};

// 사업자등록번호 포맷팅 (123-45-67890)
export const formatBusinessNumber = (value: string): string => {
  const numbers = value.replace(/[^\d]/g, '');
  
  if (numbers.length <= 3) {
    return numbers;
  } else if (numbers.length <= 5) {
    return `${numbers.slice(0, 3)}-${numbers.slice(3)}`;
  } else if (numbers.length <= 10) {
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 5)}-${numbers.slice(5)}`;
  } else {
    return `${numbers.slice(0, 3)}-${numbers.slice(3, 5)}-${numbers.slice(5, 10)}`;
  }
};

