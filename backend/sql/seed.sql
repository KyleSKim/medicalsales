USE medical_sales_community;

INSERT INTO departments (dept_name, category_type) VALUES
('정형외과', '대분류'),
('신경외과', '대분류'),
('내과', '대분류'),
('외科', '대분류'),
('재활의학과', '대분류'),
('영상의학과', '대분류'),
('마취통증의학과', '대분류'),
('치과', '대분류');

INSERT INTO departments (dept_name, category_type, parent_dept_id) VALUES
('척추수술', '세부분야', 1),
('관절수술', '세부분야', 1),
('스포츠의학', '세부분야', 1),
('척추수술', '세부분야', 2),
('뇌혈관', '세부분야', 2);

INSERT INTO product_categories (dept_id, name, description) VALUES
(1, '3D Cage', '티타늄 3D 프린팅 척추 케이지'),
(1, 'Screw & Rod System', '척추 고정 나사 및 로드'),
(6, 'CT', '전산화 단층 촬영'),
(6, 'MRI', '자기공명영상'),
(6, 'C-arm', '수술용 이동형 X-ray');
