import EditableTable, { type EditableColumn } from '@react-editable-tables/native';
import { useState } from 'react';

interface User {
    id: string;
    name: string;
    age: number | undefined;
    gender: string;
    address: { city: string; street: string };
}

const data: User[] = [
    { id: '1', name: '张三', age: 28, gender: 'male', address: { city: '北京', street: '朝阳路1号' } },
    { id: '2', name: '李四', age: 24, gender: 'female', address: { city: '上海', street: '南京路2号' } },
];

const genderMap: Record<string, string> = { male: '男', female: '女' };

const columns: EditableColumn<User>[] = [
    {
        title: '姓名',
        dataIndex: 'name',
        width: 140,
        editRender: ({ value, onChange }) => (
            <input className="et-editor-input" value={value} onChange={(e) => onChange(e.target.value)} />
        ),
    },
    {
        title: '年龄',
        dataIndex: 'age',
        width: 120,
        editRender: ({ value, onChange }) => (
            <input
                className="et-editor-number"
                type="number"
                value={value ?? ''}
                onChange={(e) => onChange(e.target.value ? Number(e.target.value) : undefined)}
            />
        ),
    },
    {
        title: '性别',
        dataIndex: 'gender',
        width: 120,
        editRender: ({ value, onChange }) => (
            <select className="et-editor-select" value={value} onChange={(e) => onChange(e.target.value)}>
                <option value="">请选择</option>
                <option value="male">男</option>
                <option value="female">女</option>
            </select>
        ),
        render: (value) => genderMap[value] ?? value,
    },
    {
        title: '城市（嵌套字段）',
        dataIndex: 'address',
        width: 200,
        editRender: ({ value, onChange }) => (
            <input
                className="et-editor-input"
                value={value?.city ?? ''}
                onChange={(e) => onChange({ ...value, city: e.target.value })}
            />
        ),
        render: (value) => `${value?.city} ${value?.street}`,
    },
];

export default function EditModeDemo() {
    const [mode, setMode] = useState<'all' | 'row'>('all');
    const [dataSource, setDataSource] = useState(data);

    return (
        <div>
            <div style={{ marginBottom: 12, display: 'flex', gap: 8 }}>
                <button
                    type="button"
                    className={`et-btn ${mode === 'all' ? 'et-btn-primary' : 'et-btn-default'}`}
                    onClick={() => setMode('all')}
                >
                    全量编辑
                </button>
                <button
                    type="button"
                    className={`et-btn ${mode === 'row' ? 'et-btn-primary' : 'et-btn-default'}`}
                    onClick={() => setMode('row')}
                >
                    行编辑
                </button>
            </div>
            <p style={{ fontSize: 13, color: '#888', marginBottom: 8 }}>
                切换到「行编辑」模式，修改城市字段后点「取消」，观察城市是否还原
            </p>
            <EditableTable<User>
                bordered
                rowKey="id"
                dataSource={dataSource}
                onChange={setDataSource}
                editableMode={mode}
                columns={columns}
                onSubmit={(d) => {
                    console.log('提交数据：', d);
                    alert(`提交成功！共${d.length}条`);
                }}
            />
        </div>
    );
}
