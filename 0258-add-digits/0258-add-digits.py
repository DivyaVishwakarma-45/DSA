class Solution:
    def addDigits(self, num: int) -> int:
       temp = str(num)
       while(num>9):
        y = 0
        for i in range(len(temp)):
            z = num%10
            y+=z
            num //=10
        temp = str(y)
        num = y

       return num