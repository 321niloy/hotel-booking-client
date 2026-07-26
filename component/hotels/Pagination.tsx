'use client';
import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

interface IconProps { className?: string; }
const ChevronLeft = ({ className }: IconProps) => (<svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>);
const ChevronRight = ({ className }: IconProps) => (<svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>);

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}

export default function Pagination({ currentPage, totalPages, baseUrl }: PaginationProps) {
  const searchParams = useSearchParams();

  const createPageUrl = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', String(pageNumber));
    return `${baseUrl}?${params.toString()}`;
  };

  const getVisiblePages = () => {
    const pages: (number | string)[] = [];
    const siblingCount = 1; 
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || (i >= currentPage - siblingCount && i <= currentPage + siblingCount)) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== '...') {
        pages.push('...');
      }
    }
    return pages;
  };

  if (totalPages <= 1) return null;

  return (
    <div className="w-full bg-[#1C1C1D] py-6 sm:py-10 px-2 sm:px-4 flex items-center justify-center font-['Inter',sans-serif]">
      <nav aria-label="Hotel Pagination" className="flex items-center gap-1 sm:gap-2 max-w-full overflow-x-auto no-scrollbar">
        
        {/* Previous Page Button Arrow */}
        {currentPage > 1 ? (
          <Link 
            href={createPageUrl(currentPage - 1)}
            aria-label="Previous Page" 
            className="w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-[#242426] text-neutral-400 border border-neutral-800 hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </Link>
        ) : (
          <div className="w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-[#242426]/40 text-neutral-700 border border-neutral-800/40 cursor-not-allowed">
            <ChevronLeft className="w-4 h-4" />
          </div>
        )}

        {/* Dynamic Numerical Block List Map */}
        {getVisiblePages().map((page, index) => {
          if (page === '...') {
            return <div key={`ellipsis-${index}`} className="w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 flex items-center justify-center text-neutral-500 font-bold text-sm select-none">...</div>;
          }
          const isActive = page === currentPage;
          return isActive ? (
            <div key={page} className="w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-[#78B800] text-black font-bold text-sm shadow-[0_4px_20px_rgba(120,184,0,0.15)] select-none">{page}</div>
          ) : (
            <Link 
              key={page} 
              href={createPageUrl(page)}
              className="w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-[#242426] text-neutral-400 font-bold text-sm border border-neutral-800/80 hover:border-neutral-600 hover:text-white transition-all cursor-pointer"
            >
              {page}
            </Link>
          );
        })}

        {/* Next Page Button Arrow */}
        {currentPage < totalPages ? (
          <Link 
            href={createPageUrl(currentPage + 1)}
            aria-label="Next Page"
            className="w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-[#242426] text-neutral-400 border border-neutral-800/80 hover:border-neutral-700 hover:text-white transition-all cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <div className="w-9 h-9 sm:w-11 sm:h-11 flex-shrink-0 flex items-center justify-center rounded-xl bg-[#242426]/40 text-neutral-700 border border-neutral-800/40 cursor-not-allowed">
            <ChevronRight className="w-4 h-4" />
          </div>
        )}
      </nav>
    </div>
  );
}
