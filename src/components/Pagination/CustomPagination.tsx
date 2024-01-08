/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';
import { Pagination } from 'react-bootstrap';
import { IPaginationOptions } from './types/CustomPagination.dto';
import './css/CustomPaginations.scss'

const CustomPagination: React.FC<IPaginationOptions> = ({ totalRecords,limit, onPageChange, currentPage }) => {
  
  const totalPages = Math.ceil(totalRecords / limit);
  const pagesToShow = 5;

  const handlePageChange = (page: number) => {
    if(page === currentPage) return
    onPageChange(page)
  };

  const getPaginationItems = () => {
    const items = [];
    const maxPages = Math.min(pagesToShow, totalPages);

    // Calculate the start and end page numbers to display
    let startPage = Math.max(1, currentPage - Math.floor(maxPages / 2));
    let endPage = startPage + maxPages - 1;

    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = Math.max(1, endPage - maxPages + 1);
    }

    // Show the first page
    if (startPage > 1) {
      items.push(
        <Pagination.Item
          key={`1-firstpage`}
          active={currentPage === 1}
          onClick={() => handlePageChange(1)}
        >
          1
        </Pagination.Item>
      );
      if (startPage > 2) {
        items.push(
          <Pagination.Ellipsis key="ellipsis-start-2" disabled />
        );
      }
    }

    // Show the page numbers
    for (let i = startPage; i <= endPage; i++) {
      items.push(
        <Pagination.Item
          key={`${i}-items-pagination`}
          active={i === currentPage}
          onClick={() => handlePageChange(i)}
        >
          {i}
        </Pagination.Item>
      );
    }

    // Show the last page
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        items.push(
          <Pagination.Ellipsis key="ellipsis-end" disabled />
        );
      }
      items.push(
        <Pagination.Item
          key={`${totalPages}-endpagination`}
          active={currentPage === totalPages}
          onClick={() => handlePageChange(totalPages)}
        >
          {totalPages}
        </Pagination.Item>
      );
    }

    return items;
  };

  return (
    <Pagination className=''>
      <Pagination.Prev
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      />
      {getPaginationItems()}
      <Pagination.Next
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      />
    </Pagination>
  );
};

export default CustomPagination;