// Khởi tạo mảng dữ liệu sinh viên mẫu
const students = [
  { ID: "SV01", Name: "Nguyễn Văn A", Age: 20, Score: 8.5 },
  { ID: "SV02", Name: "Trần Thị B", Age: 21, Score: 6.5 },
  { ID: "SV03", Name: "Lê Văn C", Age: 19, Score: 4.0 },
  { ID: "SV04", Name: "Phạm Thị D", Age: 22, Score: 9.0 },
  { ID: "SV05", Name: "Hoàng Văn E", Age: 20, Score: 5.0 }
];

// Lặp qua mảng để xử lý và hiển thị
students.forEach(student => {
  let result = "";
  
  // Kiểm tra điều kiện điểm số
  if (student.Score >= 8) {
    result = "Giỏi";
  } else if (student.Score >= 5) {
    result = "Khá";
  } else {
    result = "Trung Bình";
  }

  // In ra màn hình
  console.log(`${student.ID} | ${student.Name} | Tuổi: ${student.Age} | Điểm: ${student.Score} | Kết quả: ${result}`);
});