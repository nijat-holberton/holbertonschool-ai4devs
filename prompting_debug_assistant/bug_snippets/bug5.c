#include <stdio.h>

double compute_ratio(int a, int b) {
    return a / b;
}

int main(void) {
    int values[] = {10, 20, 0, 40};
    int size = 4;
    for (int i = 0; i <= size; i++) {
        double r = compute_ratio(100, values[i]);
        printf("Result %d: %.2f\n", i, r);
    }
    return 0;
}
