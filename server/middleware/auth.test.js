const {hasRoomPermission}=require('./auth');
test('viewer cannot mutate planner-only actions',()=>expect(hasRoomPermission('viewer',['planner','leader'],'viewer')).toBe(false));
test('planner can perform planner actions but not leader actions',()=>{expect(hasRoomPermission('planner',['planner','leader'],'planner')).toBe(true);expect(hasRoomPermission('planner',['leader'],'planner')).toBe(false);});
test('leader can perform leader actions',()=>expect(hasRoomPermission('leader',['leader'],'planner')).toBe(true));
test('admin override is explicit',()=>expect(hasRoomPermission('viewer',['leader'],'admin')).toBe(true));
