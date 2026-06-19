package main

import (
	"fmt"
)

type Field struct {
	s [][]bool
	w, h int
}

func NewField(w, h int) *Field {
	s := make([][]bool, h)
	for i := range s {
		s[i] = make([]bool, w)
	}
	return &Field(s: s, h: h, w: w)
}

func (f *Field) Set(x, y int, v bool) {
	f.s[y][x] = v
}

func (f *Field) Alive(x, y int) bool {
	x += f.w
	y += f.h
	x %= f.w
	y %= f.h
	return f.s[y][x]
}