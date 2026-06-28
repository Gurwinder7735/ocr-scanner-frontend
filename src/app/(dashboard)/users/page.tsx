"use client";

import { useCallback, useEffect, useState } from "react";
import { Button, Input, Modal, Select, Space, Tag, Tooltip, notification } from "antd";
import { ShieldCheck, Trash2, UserCheck, UserX } from "lucide-react";
import type { ColumnsType } from "antd/es/table";
import { DataTable } from "@/components/common/Table/DataTable";
import { PageHeader } from "@/components/ui/PageHeader";
import { apiRequest } from "@/lib/api/axiosInstance";
import { API_ENDPOINTS } from "@/lib/api/endpoints";
import { useAuth } from "@/hooks/useAuth";
import type { User } from "@/types/models/User";
import type { PaginatedUsersResponse } from "@/types/models/User";

const ROLE_OPTIONS = [
  { label: "User", value: "user" },
  { label: "Admin", value: "admin" },
];

export default function UsersPage() {
  const { user: currentUser } = useAuth();
  const isAdmin = currentUser?.roles.includes("admin") ?? false;

  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [roleModalUser, setRoleModalUser] = useState<User | null>(null);
  const [selectedRoles, setSelectedRoles] = useState<string[]>([]);
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const [isMutating, setIsMutating] = useState(false);

  const fetchUsers = useCallback(
    async (p = page) => {
      setIsLoading(true);
      try {
        const result = await apiRequest<PaginatedUsersResponse>({
          url: API_ENDPOINTS.users.list,
          method: "GET",
          params: { page: p, page_size: pageSize },
        });
        setUsers(result.data);
        setTotal(result.total);
      } catch {
        notification.error({ message: "Failed to load users" });
      } finally {
        setIsLoading(false);
      }
    },
    [page, pageSize],
  );

  useEffect(() => {
    fetchUsers(page);
  }, [page, fetchUsers]);

  const handleAssignRoles = async () => {
    if (!roleModalUser) return;
    setIsMutating(true);
    try {
      await apiRequest({
        url: API_ENDPOINTS.users.assignRoles(roleModalUser.id),
        method: "PUT",
        data: { roles: selectedRoles },
      });
      notification.success({ message: "Roles updated" });
      setRoleModalUser(null);
      fetchUsers(page);
    } catch (err) {
      notification.error({
        message: "Failed to update roles",
        description: err instanceof Error ? err.message : undefined,
      });
    } finally {
      setIsMutating(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!deleteUserId) return;
    setIsMutating(true);
    try {
      await apiRequest({ url: API_ENDPOINTS.users.delete(deleteUserId), method: "DELETE" });
      notification.success({ message: "User deleted" });
      setDeleteUserId(null);
      fetchUsers(page);
    } catch (err) {
      notification.error({
        message: "Failed to delete user",
        description: err instanceof Error ? err.message : undefined,
      });
    } finally {
      setIsMutating(false);
    }
  };

  const filteredUsers = search
    ? users.filter((u) => u.email.toLowerCase().includes(search.toLowerCase()))
    : users;

  const columns: ColumnsType<User> = [
    {
      title: "Email",
      dataIndex: "email",
      render: (email: string) => (
        <span className="font-medium text-zinc-900 font-mono text-sm">{email}</span>
      ),
    },
    {
      title: "Roles",
      dataIndex: "roles",
      render: (roles: string[]) => (
        <Space size={4} wrap>
          {roles.map((role) => (
            <Tag
              key={role}
              color={role === "admin" ? "geekblue" : "default"}
              className="rounded-full font-medium capitalize text-xs"
            >
              {role}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: "Status",
      dataIndex: "is_active",
      width: 110,
      render: (active: boolean) =>
        active ? (
          <span className="inline-flex items-center gap-1.5 text-emerald-600 text-sm font-medium">
            <UserCheck className="w-3.5 h-3.5" />
            Active
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-red-500 text-sm font-medium">
            <UserX className="w-3.5 h-3.5" />
            Inactive
          </span>
        ),
    },
    ...(isAdmin
      ? [
          {
            title: "Actions",
            align: "right" as const,
            width: 140,
            render: (_: unknown, user: User) => (
              <Space>
                <Tooltip title="Manage roles">
                  <Button
                    size="small"
                    icon={<ShieldCheck className="w-3.5 h-3.5" />}
                    onClick={() => {
                      setRoleModalUser(user);
                      setSelectedRoles(user.roles);
                    }}
                  >
                    Roles
                  </Button>
                </Tooltip>
                <Tooltip title="Delete user">
                  <Button
                    size="small"
                    danger
                    icon={<Trash2 className="w-3.5 h-3.5" />}
                    onClick={() => setDeleteUserId(user.id)}
                  />
                </Tooltip>
              </Space>
            ),
          },
        ]
      : []),
  ];

  return (
    <div>
      <PageHeader
        title="Users"
        subtitle="View and manage registered users, roles, and account status."
      />

      {!isAdmin && (
        <div className="mb-4 px-4 py-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-700 text-sm">
          You are viewing users in read-only mode. Admin role required to manage users.
        </div>
      )}

      <div className="mb-4">
        <Input.Search
          placeholder="Filter by email…"
          allowClear
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
      </div>

      <DataTable<User>
        columns={columns}
        dataSource={filteredUsers}
        loading={isLoading}
        rowKey="id"
        pagination={{
          current: page,
          pageSize,
          total,
          onChange: (p) => setPage(p),
          showSizeChanger: false,
          showTotal: (t) => `${t} users`,
        }}
      />

      {/* Role assignment modal */}
      <Modal
        title={`Manage roles — ${roleModalUser?.email}`}
        open={!!roleModalUser}
        onCancel={() => setRoleModalUser(null)}
        onOk={handleAssignRoles}
        okText="Save roles"
        confirmLoading={isMutating}
        destroyOnHidden
      >
        <p className="text-zinc-500 text-sm mb-4">
          Select the roles to assign to this user. Removing the <code>admin</code> role will
          revoke management privileges.
        </p>
        <Select
          mode="multiple"
          className="w-full"
          placeholder="Select roles"
          value={selectedRoles}
          onChange={setSelectedRoles}
          options={ROLE_OPTIONS}
        />
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        title="Delete user"
        open={!!deleteUserId}
        onCancel={() => setDeleteUserId(null)}
        onOk={handleDeleteUser}
        okText="Delete"
        okButtonProps={{ danger: true }}
        confirmLoading={isMutating}
        destroyOnHidden
      >
        <p className="text-zinc-600">
          Are you sure you want to permanently delete this user? This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
