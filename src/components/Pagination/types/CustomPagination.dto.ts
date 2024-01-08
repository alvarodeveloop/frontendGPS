export interface IPaginationOptions{
    totalRecords: number;
    limit: number;
    onPageChange: (offset: number) => void
    currentPage: number
}